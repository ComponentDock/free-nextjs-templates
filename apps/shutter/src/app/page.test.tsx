import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the skip link, header, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    const skip = screen.getByRole('link', { name: /skip to main content/i })
    expect(skip).toHaveAttribute('href', '#main')
    expect(document.getElementById('main')).not.toBeNull()

    const main = within(screen.getByRole('main'))
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Capturing Moments That Last Forever/,
    )
    expect(main.getByRole('heading', { level: 2, name: 'Selected Work' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'About Elena' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Services & Packages' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'The Edit Makes the Shot' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Kind Words' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: "Let's Create Together" }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      null, // hero (no id in the reference)
      null, // stats band (no id in the reference)
      'portfolio',
      'about',
      'services',
      'results',
      'testimonials',
      'faq',
      'contact',
    ])
  })

  it('shows one level-1, seven level-2, ten level-3, and one level-4 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Selected Work, About Elena, Services &
    // Packages, The Edit Makes the Shot, Kind Words, Frequently Asked
    // Questions, Let's Create Together — 7.
    // h3: Awards & Recognition + 3 service cards + 5 FAQ items + Contact
    // Details — 10.
    // h4: the footer's Explore column heading — 1.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(7)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(10)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(1)
  })

  it('keeps the dangling anchor set exactly {"", home}', () => {
    const { container } = render(<Page />)
    const anchors = Array.from(container.querySelectorAll('a[href]'))
    expect(anchors.length).toBeGreaterThan(0)

    // The reference navbar carries a decorative "#" (Pricing, Blog) and the
    // wordmarks point at "#home", but the hero carries no id — this port does
    // not invent ids or re-point hrefs, so the dangling set is exactly these
    // two. Any new untargeted anchor fails.
    const dangling = new Set<string>()
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href')!
      if (!href.startsWith('#')) continue
      const id = href.slice(1)
      if (document.getElementById(id) === null) {
        dangling.add(id)
      }
    }
    expect(Array.from(dangling).sort()).toEqual(['', 'home'])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText('© 2026 Shutter. All rights reserved.')).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })

  it('renders the cookie banner and the back-to-top button', () => {
    render(<Page />)
    expect(screen.getByRole('region', { name: 'Cookie consent' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back to top' })).toBeInTheDocument()
  })
})
