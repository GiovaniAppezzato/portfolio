import { NetworkPattern } from '@/components/network/network-pattern'
import { Container } from '@/components/ui/container'
import { LinkButton } from '@/components/ui/link-button'
import { profile } from '@/content/profile'

function App() {
  return (
    <main>
      <Container className="grid items-center gap-12 py-section md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="text-label text-text-label">{profile.role}</span>
          <h1 className="text-display">
            {profile.headline.lead} <span className="font-extrabold text-text-accent">{profile.headline.highlight}</span>
          </h1>
          <p className="max-w-content text-body text-text-body">{profile.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton href="#projetos">Ver projetos</LinkButton>
            <LinkButton href={profile.contact.linkedin} variant="outline">
              LinkedIn
            </LinkButton>
            <LinkButton href={profile.contact.github} variant="outline">
              GitHub
            </LinkButton>
          </div>
        </div>
        <NetworkPattern />
      </Container>
    </main>
  )
}

export default App
