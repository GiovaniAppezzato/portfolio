import type { Project } from '@/content/projects'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="group relative flex flex-col gap-4 rounded-md bg-bg-surface p-3.5 pb-6 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-text-accent">
      <img
        src={project.image}
        alt={project.imageAlt}
        width={project.imageWidth}
        height={project.imageHeight}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-sm bg-bg-placeholder"
      />
      <div className="flex flex-col gap-2 px-2.5">
        <span className="text-label-sm text-text-label">{project.tag}</span>
        <h3 className="text-heading-2">{project.name}</h3>
        <p className="text-support font-regular text-text-muted">{project.summary}</p>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => onOpen(project)}
          className="mt-1 self-start text-button text-text-accent underline decoration-1 underline-offset-3 group-hover:text-action-primary-bg-hover after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          Ver mais <span className="sr-only">sobre {project.name}</span>
        </button>
      </div>
    </article>
  )
}
