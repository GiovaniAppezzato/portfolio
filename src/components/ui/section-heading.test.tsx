import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SectionHeading } from '@/components/ui/section-heading'

describe('SectionHeading', () => {
  it('renders the label and the title as a second level heading', () => {
    render(<SectionHeading label="Projetos" title="Onde já coloquei a mão" />)

    expect(screen.getByText('Projetos')).toBeDefined()
    expect(screen.getByRole('heading', { level: 2, name: 'Onde já coloquei a mão' })).toBeDefined()
  })
})
