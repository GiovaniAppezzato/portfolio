import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ProjectCard } from '@/components/projects/project-card'
import { ProjectDialog } from '@/components/projects/project-dialog'
import { ProjectHoverPanel } from '@/components/projects/project-hover-panel'
import { Container } from '@/components/ui/container'
import { SectionHeading } from '@/components/ui/section-heading'
import { projects, type Project } from '@/content/projects'

// Depois de fechar, o painel só volta quando o mouse se afasta ou sai da grade, para não reabrir sob o cursor.
const REOPEN_DELAY_MS = 1000
const REOPEN_DISTANCE_PX = 80

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isHoverPanelClosed, setIsHoverPanelClosed] = useState(false)
  const gridRef = useRef<HTMLUListElement>(null)
  const closedAt = useRef(0)
  const pointerAnchor = useRef<{ x: number; y: number } | null>(null)
  const reopenTimer = useRef<number | undefined>(undefined)

  function closeHoverPanel() {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    pointerAnchor.current = null
    closedAt.current = Date.now()
    window.clearTimeout(reopenTimer.current)
    setIsHoverPanelClosed(true)
  }

  function handleGridMouseMove(event: MouseEvent) {
    if (!isHoverPanelClosed) return

    const point = { x: event.clientX, y: event.clientY }
    const anchor = pointerAnchor.current
    if (!anchor || Date.now() - closedAt.current < REOPEN_DELAY_MS) {
      pointerAnchor.current = point
      return
    }

    if (Math.hypot(point.x - anchor.x, point.y - anchor.y) > REOPEN_DISTANCE_PX) {
      pointerAnchor.current = null
      setIsHoverPanelClosed(false)
    }
  }

  function handleGridMouseLeave() {
    pointerAnchor.current = null
    if (!isHoverPanelClosed) return

    const remaining = REOPEN_DELAY_MS - (Date.now() - closedAt.current)
    window.clearTimeout(reopenTimer.current)
    reopenTimer.current = window.setTimeout(() => setIsHoverPanelClosed(false), Math.max(0, remaining))
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape' || !window.matchMedia('(hover: hover)').matches) return
      if (gridRef.current?.querySelector('.project-cell:hover, .project-cell:has(:focus-visible)')) closeHoverPanel()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(reopenTimer.current)
    }
  }, [])

  return (
    <section id="projetos">
      <Container className="flex flex-col gap-7 pt-10 pb-section md:gap-10 md:pt-16">
        <SectionHeading label="Projetos" title="Onde já coloquei a mão" />
        <div className="project-dim" aria-hidden="true" />
        <ul
          ref={gridRef}
          data-closed={isHoverPanelClosed || undefined}
          onMouseMove={handleGridMouseMove}
          onMouseLeave={handleGridMouseLeave}
          onFocus={() => setIsHoverPanelClosed(false)}
          className="project-grid grid grid-cols-[repeat(auto-fill,minmax(min(320px,100%),1fr))] gap-6"
        >
          {projects.map((project) => (
            <li key={project.slug} className="project-cell group/cell">
              <ProjectCard project={project} onOpen={setSelectedProject} />
              <ProjectHoverPanel project={project} onClose={closeHoverPanel} />
            </li>
          ))}
        </ul>
      </Container>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
