import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { Tag } from '@/components/ui/tag'
import { skillGroups } from '@/content/skills'

export function SkillsSection() {
  return (
    <section id="competencias">
      <Container className="flex flex-col gap-7 pt-section pb-10 md:gap-10 md:pb-16">
        <SectionHeading label="Competências" title="Ferramentas do dia a dia" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-6">
          {skillGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-4 border-t border-border-default pt-5">
              <h3 className="text-heading-3">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
