import { NetworkPattern } from '@/components/network/network-pattern'
import { Container } from '@/components/ui/container'
import { LinkButton } from '@/components/ui/link-button'
import { profile } from '@/content/profile'

export function HeroSection() {
  return (
    <section id="topo">
      <Container className="grid items-center gap-12 pt-10 pb-section md:pt-18 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="text-label text-text-label">{profile.role}</span>
          <h1 className="text-display">
            {profile.headline.lead} <span className="font-extrabold text-text-accent">{profile.headline.highlight}</span>
          </h1>
          <p className="max-w-content text-lead text-text-muted">{profile.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <LinkButton href="#projetos">Ver projetos</LinkButton>
            <LinkButton href={profile.contact.linkedin} target="_blank" rel="noreferrer" variant="outline">
              LinkedIn
            </LinkButton>
            <LinkButton href={profile.contact.github} target="_blank" rel="noreferrer" variant="outline">
              GitHub
            </LinkButton>
          </div>
        </div>
        <NetworkPattern />
      </Container>
    </section>
  )
}
