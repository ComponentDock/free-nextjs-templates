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
    expect(
      main.getByRole('heading', { level: 1, name: /The Future of AI is Here/ }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Learn from the Best' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Three Distinct Paths' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Three Days of Innovation' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Secure Your Spot' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Backed by Leaders' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'The Armory' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: /Got Questions/ })).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('shows one level-1 heading, seven level-2 headings, and thirty-three level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Speakers, Tracks, Schedule, Tickets,
    // Sponsors, Venue, FAQ (main) — 7. h3: 8 speaker cards + 3 track cards
    // + 3 schedule days + 4 ticket tiers + 5 sponsor headings (4 tiers +
    // "Become a Sponsor") + 1 "Nearby Hotels" + 6 FAQ questions (main) +
    // 3 footer columns — 33.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(7)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(33)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      'speakers',
      'tracks',
      'schedule',
      'tickets',
      'sponsors',
      'venue',
      'faq',
    ])
  })

  it('resolves every in-page anchor', () => {
    const { container } = render(<Page />)
    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(0)

    // Every href maps onto a section of this single page, so the dangling
    // set must stay empty — any new untargeted anchor fails.
    const dangling: string[] = []
    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      if (document.getElementById(id) === null) {
        dangling.push(id)
      }
    }
    expect(dangling).toEqual([])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(
      within(footer).getByText(new RegExp(`© \\d{4} Keynote Conference\\. All rights reserved\\.`)),
    ).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
