import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '@/App'

describe('App', () => {
  it('renders the main heading', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'Arquitetando sistemas que escalam.' })).toBeDefined()
  })

  it('links the navigation to each section', () => {
    render(<App />)

    const nav = screen.getByRole('navigation', { name: 'Seções' })
    const targets = within(nav)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))

    expect(targets).toEqual(['#sobre', '#competencias', '#projetos', '#contato'])
    for (const target of targets) {
      expect(document.querySelector(target!)).not.toBeNull()
    }
  })
})
