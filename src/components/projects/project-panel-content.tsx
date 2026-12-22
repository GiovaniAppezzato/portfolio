import { ProjectImage } from '@/components/projects/project-image'
import type { Project } from '@/content/projects'

type ProjectPanelContentProps = {
  project: Project
  headingLevel: 'h2' | 'h4'
  headingId?: string
  imageLoading?: 'eager' | 'lazy'
  onClose: () => void
}

export function ProjectPanelContent({
  project,
  headingLevel: Heading,
  headingId,
  imageLoading = 'lazy',
  onClose,
}: ProjectPanelContentProps) {
  return (
    <>
      <button
        type="button"
        aria-label="Fechar"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex size-11 items-center justify-center rounded-full bg-bg-surface/90 text-text-primary inset-ring inset-ring-border-default transition-colors duration-fast hover:bg-action-primary-bg hover:text-action-primary-text"
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
        >
          <path d="M4 4 L14 14 M14 4 L4 14" />
        </svg>
      </button>
      <ProjectImage src={project.image} alt="" loading={imageLoading} className="project-panel-image size-full" />
      <div className="flex flex-col gap-3.5 overflow-y-auto px-6 pt-6 pb-7 md:px-12 md:pt-12 md:pb-10">
        <span className="project-reveal text-label-sm text-text-label">{project.tag}</span>
        <Heading id={headingId} className="project-reveal text-heading-2 font-extrabold tracking-tight">
          {project.name}
        </Heading>
        <p className="project-reveal text-body text-text-body">{project.description}</p>
        <span className="project-reveal border-t border-border-default pt-2.5 text-label-sm text-text-accent">
          Minha atuação
        </span>
        <p className="project-reveal text-body text-text-muted">{project.role}</p>
      </div>
    </>
  )
}
