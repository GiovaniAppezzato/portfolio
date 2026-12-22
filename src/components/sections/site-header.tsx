import { Container } from '@/components/ui/container'
import { LinkButton } from '@/components/ui/link-button'
import { profile } from '@/content/profile'
import { cn } from '@/lib/cn'

const navItems = [
  { href: '#sobre', label: 'Sobre', desktopOnly: false },
  { href: '#competencias', label: 'Competências', desktopOnly: true },
  { href: '#projetos', label: 'Projetos', desktopOnly: false },
  { href: '#contato', label: 'Contato', desktopOnly: true },
]

export function SiteHeader() {
  return (
    <header>
      <Container className="flex items-center justify-between gap-4 py-5 md:py-7">
        <a href="#topo" className="hidden text-heading-3 font-extrabold text-text-primary no-underline md:inline">
          {profile.name}
        </a>
        <nav aria-label="Seções">
          <ul className="flex gap-5.5 md:gap-7">
            {navItems.map((item) => (
              <li key={item.href} className={cn(item.desktopOnly && 'hidden md:list-item')}>
                <a
                  href={item.href}
                  className="text-support text-text-primary no-underline hover:text-text-accent md:text-button md:font-medium"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <LinkButton href="#contato" variant="outline" size="sm" className="md:hidden">
          Contato
        </LinkButton>
      </Container>
    </header>
  )
}
