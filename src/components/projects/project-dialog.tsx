import { useEffect, useRef } from 'react'
import { ProjectPanelContent } from '@/components/projects/project-panel-content'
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
      className="project-dialog fixed inset-0 m-auto h-[min(640px,86vh)] max-h-none w-[min(1040px,92vw)] max-w-none overflow-hidden rounded-lg bg-bg-surface p-0 text-text-primary shadow-panel backdrop:bg-bg-overlay backdrop:animate-backdrop-in open:grid open:animate-panel-in open:grid-rows-[190px_minmax(0,1fr)] motion-reduce:animate-none motion-reduce:backdrop:animate-none md:h-[min(560px,86vh)] md:open:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:open:grid-rows-1"
    >
      {project && (
        <ProjectPanelContent
          project={project}
          headingLevel="h2"
          headingId="project-dialog-title"
          imageLoading="eager"
          onClose={() => dialogRef.current?.close()}
        />
      )}
    </dialog>
  )
}
