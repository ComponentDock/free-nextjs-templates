import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
  })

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
      /The Premier Technology Conference/,
    )
    expect(main.getByRole('heading', { level: 2, name: 'Learn From the Best' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Event Schedule' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Get Your Tickets' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Proudly Sponsored By' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Event Venue' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: "Don't Miss Out" })).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      null, // hero (the twin has no id on the hero)
      'speakers',
      'schedule',
      'tickets',
      'sponsors',
      'venue',
      null, // CTA banner (no id in the twin)
    ])
  })

  it('shows one level-1, six level-2, twenty-three level-3 and six level-4 headings', () => {
    render(<Page />)
    // h1: the hero headline — 1.
    // h2: Speakers, Schedule, Tickets, Sponsors, Venue, CTA banner — 6.
    // h3: 6 speaker cards + 9 day-1 schedule rows + 4 ticket tiers +
    //     "Become a Sponsor" + 3 venue cards — 23.
    // h4: 3 ticket trust items + 3 footer columns (Event, Resources,
    //     Contact) — 6.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(6)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(23)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(6)
  })

  it("resolves every in-page anchor except the twin's decorative #home links", () => {
    const { container } = render(<Page />)
    const ids = new Set(
      Array.from(container.querySelectorAll('[id]')).map((el) => el.getAttribute('id')),
    )
    const hrefs = Array.from(container.querySelectorAll('a[href^="#"]')).map((a) =>
      a.getAttribute('href'),
    )
    expect(hrefs.length).toBeGreaterThan(0)

    const dangling = new Set(
      hrefs.filter((href) => {
        const target = href!.slice(1)
        return target !== '' && !ids.has(target)
      }),
    )
    // The twin keeps `#home` on the brand, resource and legal links while
    // the hero carries no id — ported 1:1, so it is the only dangling target.
    expect(dangling).toEqual(new Set(['#home']))
  })
})
