import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('composes the header, sections and footer in the right landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    for (const heading of [
      'A Place to Belong',
      'Service Times',
      'Who We Are',
      'Upcoming Events',
      'Get Connected',
      'Recent Sermons',
      'Stories of Faith',
      "You're Welcome Here",
    ]) {
      // Some headings repeat outside main (e.g. "Service Times" in the footer)
      expect(
        screen.getAllByRole('heading', { name: new RegExp(heading) }).length,
      ).toBeGreaterThanOrEqual(1)
    }
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      null, // hero (the twin has no id on the hero)
      'services',
      'about',
      'events',
      'ministries',
      'sermons',
      'stories',
      'contact', // CTA banner doubles as the contact anchor in the twin
    ])
  })

  it('shows the pinned heading structure', () => {
    render(<Page />)
    // h1: the hero headline — 1.
    // h2: "Join Us This Week" (hero card), Service Times, Who We Are,
    //     Upcoming Events, Get Connected, Recent Sermons, Stories of Faith,
    //     You're Welcome Here — 8.
    // h3: 3 service cards + "What We Believe" + featured Easter event +
    //     3 event rows + 6 ministry cards + 4 sermon cards + 3 story names +
    //     footer Service Times / Contact / Connect / Grow / Resources — 26.
    // h4: the four "What We Believe" beliefs — 4.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(26)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4)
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
    // The twin keeps `#home` on the brand, footer and legal links while no
    // element carries that id — ported 1:1, so it is the only dangling target.
    expect(dangling).toEqual(new Set(['#home']))
  })
})
