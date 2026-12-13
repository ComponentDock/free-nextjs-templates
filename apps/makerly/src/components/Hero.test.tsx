import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the headline, blurb, and both call-to-action buttons', () => {
    render(<Hero />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toMatch(/We Are Makerly/)
    expect(heading.textContent).toMatch(/Design & Development Service Provider/)

    expect(screen.getByRole('link', { name: 'More About Us' })).toHaveAttribute('href', '#about')
    const demo = screen.getByRole('link', { name: /Watch Live Demo/ })
    expect(demo).toHaveAttribute('href', 'https://vimeo.com/317571768')
    expect(demo).toHaveAttribute('target', '_blank')
    expect(demo).toHaveAttribute('rel', 'noreferrer')
  })

  it('renders the seeded background photograph, hidden from assistive tech', () => {
    const { container } = render(<Hero />)

    const image = container.querySelector('img')
    expect(image).not.toBeNull()
    expect(image!.getAttribute('src')).toBe('https://picsum.photos/seed/makerly-hero/1920/1080')
    expect(image!.getAttribute('alt')).toBe('')
    expect(image!.getAttribute('aria-hidden')).toBe('true')
  })
})
