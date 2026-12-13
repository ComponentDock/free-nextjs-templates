import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Portfolio } from './Portfolio'

describe('Portfolio', () => {
  it('renders the heading and at least four project cards', () => {
    render(<Portfolio />)

    expect(screen.getByRole('heading', { name: 'See our Online Portfolio' })).toBeInTheDocument()
    expect(screen.getAllByRole('img').length).toBeGreaterThanOrEqual(4)
  })

  it('labels every project image with its caption', () => {
    const { container } = render(<Portfolio />)

    const images = Array.from(container.querySelectorAll('img'))
    expect(images.length).toBe(6)
    for (const image of images) {
      expect(image.getAttribute('alt')).toBeTruthy()
      expect(image.getAttribute('src')).toContain('picsum.photos/seed/motif-work-')
    }

    const captions = Array.from(container.querySelectorAll('figcaption span')).map(
      (node) => node.textContent,
    )
    expect(captions).toContain('DFR Corp. Branding')
    expect(captions).toContain('Orbit Print Pack')
  })
})
