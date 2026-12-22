import { useState } from 'react'
import { ProjectCard } from '@/components/projects/project-card'
import { ProjectDialog } from '@/components/projects/project-dialog'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { projects, type Project } from '@/content/projects'

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="projetos">
      <Container className="flex flex-col gap-7 pt-10 pb-section md:gap-10 md:pt-16">
        <SectionHeading label="Projetos" title="Onde já coloquei a mão" />
        <ul className="columns-[3_300px] gap-x-6">
          {projects.map((project) => (
            <li key={project.slug} className="mb-6 break-inside-avoid">
              <ProjectCard project={project} onOpen={setSelectedProject} />
            </li>
          ))}
        </ul>
      </Container>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
