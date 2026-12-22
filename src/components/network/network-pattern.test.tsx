import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { NetworkPattern } from '@/components/network/network-pattern'

describe('NetworkPattern', () => {
  it('is hidden from assistive technologies', () => {
    const { container } = render(<NetworkPattern />)

    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
  })

  it('has a single main node', () => {
    const { container } = render(<NetworkPattern />)

    expect(container.querySelectorAll('.fill-node-main')).toHaveLength(1)
  })
})
