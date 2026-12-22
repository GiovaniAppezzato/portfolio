import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LinkButton } from '@/components/ui/link-button'

describe('LinkButton', () => {
  it('renders a link to the given address', () => {
    render(<LinkButton href="#projetos">Ver projetos</LinkButton>)

    expect(screen.getByRole('link', { name: 'Ver projetos' }).getAttribute('href')).toBe('#projetos')
  })

  it('keeps the extra class names', () => {
    render(
      <LinkButton href="#contato" variant="outline" className="self-start">
        Contato
      </LinkButton>,
    )

    expect(screen.getByRole('link', { name: 'Contato' }).className).toContain('self-start')
  })
})
