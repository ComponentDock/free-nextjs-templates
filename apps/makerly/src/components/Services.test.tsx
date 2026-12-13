import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Services } from './Services'

describe('Services', () => {
  it('renders the heading and the three service tiles', () => {
    render(<Services />)

    expect(
      screen.getByRole('heading', { level: 2, name: /We Provide These Services to Our Customers/ }),
    ).toBeInTheDocument()
    for (const title of ['Story Boarding', 'Creative Design', 'Web Development']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }
  })

  it('renders one lucide glyph per tile, hidden from assistive tech', () => {
    const { container } = render(<Services />)

    const icons = container.querySelectorAll('section svg.lucide')
    expect(icons).toHaveLength(3)
    for (const icon of icons) {
      expect(icon.getAttribute('aria-hidden')).toBe('true')
    }
  })
})
