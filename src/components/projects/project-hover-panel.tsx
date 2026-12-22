import { ProjectPanelContent } from '@/components/projects/project-panel-content'
import type { Project } from '@/content/projects'

type ProjectHoverPanelProps = {
  project: Project
  onClose: () => void
}

export function ProjectHoverPanel({ project, onClose }: ProjectHoverPanelProps) {
  return (
    <div className="project-hover-panel">
      <ProjectPanelContent project={project} headingLevel="h4" onClose={onClose} />
    </div>
  )
}
