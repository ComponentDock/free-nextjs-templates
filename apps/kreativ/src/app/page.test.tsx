import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    const main = within(screen.getByRole('main'))
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(
      /We Create Bold Digital Experiences/,
    )
    expect(main.getByRole('heading', { level: 2, name: 'What We Do' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Selected Work' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'What Clients Say' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: "Let's Work Together" })).toBeInTheDocument()

    // Skip link first, targeting the main landmark.
    const skip = screen.getByRole('link', { name: /skip to main content/i })
    expect(skip).toHaveAttribute('href', '#main')
    expect(document.getElementById('main')).not.toBeNull()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      null, // hero (no id in the reference)
      null, // awards strip (no id in the reference)
      'services',
      'work',
      null, // testimonials (no id in the reference)
      'contact',
    ])
  })

  it('shows one level-1, four level-2, fourteen level-3, and three level-4 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: What We Do, Selected Work, What Clients Say,
    // Let's Work Together — 4.
    // h3: 4 service cards + 3 project titles × 2 labels + 4 contact blocks — 14.
    // h4: the footer's Navigation / Services / Contact column headings — 3.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(14)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(3)
  })

  it('keeps the dangling anchor set exactly {about, home}', () => {
    const { container } = render(<Page />)
    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(0)

    // The reference has no #about or #home section (About is a sub-page of
    // the source design and the hero carries no id) — this port does not
    // invent ids or re-point hrefs, so the dangling set is exactly these
    // two. Any new untargeted anchor fails.
    const dangling = new Set<string>()
    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      if (document.getElementById(id) === null) {
        dangling.add(id)
      }
    }
    expect(Array.from(dangling).sort()).toEqual(['about', 'home'])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText('© 2026 Kreativ. All rights reserved.')).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
