import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { profile } from '@/content/profile'

export function AboutSection() {
  return (
    <section id="sobre" className="bg-bg-surface">
      <Container className="grid items-center gap-10 py-section md:grid-cols-2 md:gap-16">
        <img
          src={profile.photo}
          alt={profile.name}
          width={960}
          height={960}
          decoding="async"
          className="aspect-4/5 w-full max-w-105 rounded-md object-cover object-[50%_30%]"
        />
        <div className="flex flex-col gap-5">
          <SectionHeading label="Sobre" title={profile.about.title} />
          {profile.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body text-text-body">
              {paragraph}
            </p>
          ))}
          <a
            href={profile.resume.url}
            download={profile.resume.fileName}
            className="self-start text-button underline decoration-1 underline-offset-3"
          >
            Baixar currículo
          </a>
        </div>
      </Container>
    </section>
  )
}
