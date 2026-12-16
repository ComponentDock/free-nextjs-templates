import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    const main = within(screen.getByRole('main'))
    expect(main.getByRole('heading', { level: 1, name: 'Dream Heaven City' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: /We've been creating Awesome Since 1992/ }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: /Latest Completed Projects/ }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: /Get to Know Project Estimate/ }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: /What People Say About Us/ }),
    ).toBeInTheDocument()
    expect(main.getByRole('region', { name: /company stats/i })).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('shows one level-1 heading, four level-2 headings, and nine level-3 headings', () => {
    render(<Page />)
    // h1: the hero. h2: About, Portfolio, Estimate, Testimonials. h3: 4
    // portfolio project titles + 5 footer column headings (Top Products,
    // Quick Links, Features, Resources, Newsletter).
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(9)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      'about',
      null, // overview stats band
      'projects',
      'service', // estimate CTA
      null, // testimonials
    ])
    expect(screen.getByRole('contentinfo').id).toBe('contact')
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)
    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(0)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Pinnacle\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
