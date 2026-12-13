import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Portfolio } from './Portfolio'

describe('Portfolio', () => {
  it('renders the heading, three project cards, and the View all Works button', () => {
    render(<Portfolio />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Recent Portfolio Showcase' }),
    ).toBeInTheDocument()
    for (const title of [
      'Santorini Island Dream',
      'Proper Guided Tour',
      'Holiday and Fun Package',
    ]) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'View all Works' })).toHaveAttribute(
      'href',
      '#projects',
    )
  })

  it('gives every card a seeded image whose alt equals the title', () => {
    render(<Portfolio />)

    for (const [seed, title] of [
      ['makerly-project-1', 'Santorini Island Dream'],
      ['makerly-project-2', 'Proper Guided Tour'],
      ['makerly-project-3', 'Holiday and Fun Package'],
    ] as const) {
      const image = screen.getByAltText(title)
      expect(image.getAttribute('src')).toBe(`https://picsum.photos/seed/${seed}/640/480`)
    }
  })
})
