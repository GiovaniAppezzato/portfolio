import { Container } from '@/components/ui/container'
import { profile } from '@/content/profile'

export function SiteFooter() {
  return (
    <footer className="bg-bg-inverse">
      <Container className="border-t border-border-inverse pt-6 pb-10 text-support font-regular text-text-inverse-muted">
        {profile.name} · {profile.location}
      </Container>
    </footer>
  )
}
