import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AboutSection } from '@/components/sections/about-section'

describe('AboutSection', () => {
  it('links to the resume download', () => {
    render(<AboutSection />)

    const link = screen.getByRole('link', { name: 'Baixar currículo' })
    expect(link.getAttribute('href')).toBe('/curriculo-giovani-appezzato.pdf')
    expect(link.hasAttribute('download')).toBe(true)
  })
})
