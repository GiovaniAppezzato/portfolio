import { useEffect, useRef } from 'react'
import { ProjectImage } from '@/components/projects/project-image'
import type { Project } from '@/content/projects'

type ProjectDialogProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="fixed inset-0 m-auto h-[min(640px,86vh)] max-h-none w-[min(1040px,92vw)] max-w-none overflow-hidden rounded-lg bg-bg-surface p-0 text-text-primary shadow-panel backdrop:bg-bg-overlay backdrop:animate-backdrop-in open:grid open:animate-panel-in open:grid-rows-[200px_minmax(0,1fr)] motion-reduce:animate-none motion-reduce:backdrop:animate-none md:h-[min(560px,86vh)] md:open:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:open:grid-rows-1"
    >
      {project && (
        <>
          <button
            type="button"
            aria-label="Fechar"
            onClick={() => dialogRef.current?.close()}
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
          <ProjectImage src={project.image} alt="" loading="eager" className="size-full" />
          <div className="flex flex-col gap-3.5 overflow-y-auto p-7 md:px-12 md:pt-12 md:pb-10">
            <span className="project-reveal text-label-sm text-text-label">{project.tag}</span>
            <h2 id="project-dialog-title" className="project-reveal text-heading-2 font-extrabold tracking-tight">
              {project.name}
            </h2>
            <p className="project-reveal text-body text-text-body">{project.description}</p>
            <span className="project-reveal border-t border-border-default pt-2.5 text-label-sm text-text-accent">
              Minha atuação
            </span>
            <p className="project-reveal text-body text-text-muted">{project.role}</p>
          </div>
        </>
      )}
    </dialog>
  )
}
