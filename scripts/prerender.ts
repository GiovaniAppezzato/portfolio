import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const rootDir = resolve(import.meta.dirname, '..')
const clientDir = resolve(rootDir, 'dist')
const serverDir = resolve(rootDir, 'dist-ssr')
const appPlaceholder = '<!--app-html-->'

type ServerEntry = {
  render: () => Promise<string>
}

function readSiteUrl(): string {
  const { VITE_SITE_URL } = loadEnv('production', rootDir, 'VITE_')
  if (!VITE_SITE_URL) {
    throw new Error('VITE_SITE_URL is not set: the canonical URL, Open Graph tags and sitemap need it.')
  }

  return new URL(VITE_SITE_URL).origin
}

async function renderApp(): Promise<string> {
  const entryUrl = pathToFileURL(resolve(serverDir, 'entry-server.js')).href
  const { render } = (await import(entryUrl)) as ServerEntry

  return render()
}

async function writeIndexHtml(appHtml: string): Promise<void> {
  const indexPath = resolve(clientDir, 'index.html')
  const template = await readFile(indexPath, 'utf8')

  if (!template.includes(appPlaceholder)) {
    throw new Error(`index.html has no ${appPlaceholder} placeholder.`)
  }
  if (template.includes('%VITE_')) {
    throw new Error('index.html still has environment placeholders that Vite did not replace.')
  }

  await writeFile(indexPath, template.replace(appPlaceholder, appHtml))
}

function robotsTxt(siteUrl: string): string {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`
}

function sitemapXml(siteUrl: string, lastModified: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${lastModified}</lastmod>
  </url>
</urlset>
`
}

async function prerender(): Promise<void> {
  const siteUrl = readSiteUrl()
  const today = new Date().toISOString().slice(0, 10)

  await writeIndexHtml(await renderApp())
  await writeFile(resolve(clientDir, 'robots.txt'), robotsTxt(siteUrl))
  await writeFile(resolve(clientDir, 'sitemap.xml'), sitemapXml(siteUrl, today))
}

try {
  await prerender()
} finally {
  await rm(serverDir, { recursive: true, force: true })
}
