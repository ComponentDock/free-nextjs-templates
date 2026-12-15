import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Services } from './Services'

describe('Services', () => {
  it('renders the section heading and service cards', () => {
    render(<Services />)
    expect(screen.getByRole('heading', { name: /What we offer/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Interior Architecture' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Interior Design' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Furniture' })).toBeInTheDocument()
  })

  it('renders one icon and blurb per card', () => {
    const { container } = render(<Services />)
    expect(container.querySelectorAll('.group')).toHaveLength(3)
    expect(container.querySelectorAll('svg')).toHaveLength(3)
    expect(container.querySelectorAll('p')).toHaveLength(4) // eyebrow + 3 blurbs
  })
})
