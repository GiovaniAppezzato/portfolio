import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ProjectsSection } from '@/components/sections/projects-section'
import { projects } from '@/content/projects'

describe('ProjectsSection', () => {
  it('renders a card for each project', () => {
    render(<ProjectsSection />)

    expect(screen.getAllByRole('article')).toHaveLength(projects.length)
  })

  it('opens the project details in a dialog and closes them', async () => {
    render(<ProjectsSection />)

    await userEvent.click(screen.getByRole('button', { name: 'Ver mais sobre Logzz' }))

    const dialog = screen.getByRole('dialog', { name: 'Logzz' })
    expect(dialog.hasAttribute('open')).toBe(true)
    expect(within(dialog).getByText(projects[0].role)).toBeDefined()

    await userEvent.click(within(dialog).getByRole('button', { name: 'Fechar' }))

    expect(dialog.hasAttribute('open')).toBe(false)
    expect(within(dialog).queryByText(projects[0].role)).toBeNull()
  })
})
