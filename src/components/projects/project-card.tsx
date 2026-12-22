import { ProjectImage } from '@/components/projects/project-image'
import type { Project } from '@/content/projects'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="relative flex h-full flex-col gap-4 rounded-md bg-bg-surface p-3.5 pb-6 transition-transform duration-base ease-emphasized group-hover/cell:-translate-y-1 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-text-accent motion-reduce:transition-none">
      <ProjectImage src={project.image} alt={project.imageAlt} className="h-48 shrink-0 rounded-sm md:h-52" />
      <div className="flex flex-col gap-2 px-2.5">
        <span className="text-label-sm text-text-label">{project.tag}</span>
        <h3 className="text-heading-2">{project.name}</h3>
        <p className="text-support font-regular text-text-muted">{project.summary}</p>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            if (window.matchMedia('(hover: none)').matches) onOpen(project)
          }}
          className="mt-0.5 self-start text-support font-semibold text-text-accent underline decoration-1 underline-offset-3 after:absolute after:inset-0 after:content-[''] focus-visible:outline-none can-hover:sr-only"
        >
          Ver mais <span className="sr-only">sobre {project.name}</span>
        </button>
      </div>
    </article>
  )
}
