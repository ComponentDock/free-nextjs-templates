import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections and footer in the right landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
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
      'about',
      'menu',
      null, // testimonials (the twin has no id on it)
      'reservations',
      'gallery',
    ])
  })

  it('shows the pinned heading structure', () => {
    render(<Page />)
    // h1: the hero headline — 1.
    // h2: A Family Tradition of Excellence, Chef's Selections, Reviews &
    //     Testimonials, Make a Reservation, A Glimpse of Sapor — 5.
    // h3: 4 dish cards + Quick Links / Hours / Newsletter footer columns — 7.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(7)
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
    expect(sources.length).toBe(15) // hero 1 + dishes 4 + avatars 2 + gallery 8
    for (const src of sources) {
      expect(src).toContain('picsum.photos/seed/sapor-')
    }
    const seeds = new Set(sources.map((src) => src!.match(/seed\/(sapor-\d+)\//)?.[1]))
    expect(seeds.size).toBe(15)
  })
})
