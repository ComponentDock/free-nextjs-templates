import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections and footer in the right landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      null, // stats band (the twin has no id on it)
      'services',
      'portfolio',
      'results',
      'about',
      'packages',
      'testimonials',
      'faq',
      'contact',
    ])
  })

  it('shows the pinned heading structure', () => {
    render(<Page />)
    // h1: the hero headline — 1.
    // h2: Our Services, Our Portfolio, Venue Transformations, Meet Your
    //     Planner, Wedding Packages, What Our Couples Say, Frequently
    //     Asked Questions, Let's Create Your Perfect Day — 8.
    // h3: 6 service cards + 6 couple cards + Isabella Sterling + 3 package
    //     cards + 5 FAQ questions + 4 footer columns — 25.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(25)
  })

  it('resolves every in-page anchor to an element id', () => {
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
    expect(dangling).toEqual(new Set())
  })

  it('carries the seeded placeholder images only', () => {
    const { container } = render(<Page />)
    const sources = Array.from(container.querySelectorAll('img')).map((img) =>
      img.getAttribute('src'),
    )
    expect(sources.length).toBe(12) // venue 1 + couples 6 + before/after 4 + planner 1
    for (const src of sources) {
      expect(src).toContain('picsum.photos/seed/vows-')
    }
    const seeds = new Set(sources.map((src) => src!.match(/seed\/(vows-[^/]+)\//)?.[1]))
    expect(seeds.size).toBe(12)
  })
})
