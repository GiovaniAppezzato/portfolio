import { Container } from '@/components/ui/container'
import { LinkButton } from '@/components/ui/link-button'
import { profile } from '@/content/profile'

export function ContactSection() {
  return (
    <section id="contato" className="bg-bg-inverse text-text-inverse">
      <Container className="flex flex-wrap items-end justify-between gap-10 py-section">
        <div className="flex max-w-content flex-col gap-4">
          <span className="text-label text-text-inverse-muted">Contato</span>
          <h2 className="text-heading-cta">
            Curtiu o trabalho? <span className="font-extrabold text-text-inverse-accent">Vamos conversar.</span>
          </h2>
          <a
            href={`mailto:${profile.contact.email}`}
            className="self-start text-lead font-semibold text-text-inverse hover:text-text-inverse-accent"
          >
            {profile.contact.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-3">
          <LinkButton href={profile.contact.linkedin} target="_blank" rel="noreferrer" variant="outline-inverse">
            LinkedIn
          </LinkButton>
          <LinkButton href={profile.contact.github} target="_blank" rel="noreferrer" variant="outline-inverse">
            GitHub
          </LinkButton>
          <LinkButton href={profile.contact.whatsapp} target="_blank" rel="noreferrer" variant="inverse">
            WhatsApp
          </LinkButton>
        </div>
      </Container>
    </section>
  )
}
