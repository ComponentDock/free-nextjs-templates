import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'
import { heroSlides, newsletterHeading } from '../data'

describe('Page', () => {
  it('composes the header, hero, sections and footer landmarks in order', () => {
    const { container } = render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    const headings = Array.from(container.querySelectorAll('h1, h2')).map((h) =>
      h.textContent?.trim(),
    )
    expect(headings[0]).toBe(heroSlides[0]!.headline)
    const order = [
      'Best Travel Experience Within the Universe.',
      'Latest Blog Posts.',
      'Let Us Find Your Places Within a Sec.',
      'Popular Posts to Remember',
      newsletterHeading,
    ]
    for (let i = 0; i < order.length; i += 1) {
      expect(headings.indexOf(order[i]!)).toBe(i + 1)
    }
  })

  it('renders key sections end to end', () => {
    render(<Page />)

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /RoamTRAVEL BLOG/ })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Read More' }).length).toBeGreaterThan(1)
    expect(screen.getByRole('link', { name: 'Load More Posts' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter Email')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Back to top' })).not.toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
