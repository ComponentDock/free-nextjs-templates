import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes the navbar, sections and footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(banner).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    for (const heading of [
      'Everyone is welcome here.',
      'Service Times',
      "You're Invited",
      'Recent Messages',
      'Ways to Connect',
      'Real People. Real Hope.',
      "Your story isn't over.",
    ]) {
      const level1 = screen.queryAllByRole('heading', {
        level: 1,
        name: new RegExp(heading),
      })
      const level2 = screen.queryAllByRole('heading', {
        level: 2,
        name: new RegExp(heading),
      })
      expect(level1.length + level2.length).toBeGreaterThanOrEqual(1)
    }

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      'service-times',
      'about',
      'watch',
      'connect',
      null, // Stories (the twin has no id on it)
      'give',
    ])
  })

  it('shows the pinned heading structure', () => {
    render(<Page />)
    // h1: the hero headline — 1.
    // h2: Service Times, You're Invited, Recent Messages, Ways to Connect,
    //     Real People. Real Hope., Your story isn't over. — 6.
    // h3: 3 service cards + 4 feature cards + 4 message cards + 4 connect
    //     cards + 4 footer columns — 19.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(6)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(19)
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
    expect(sources.length).toBe(8) // hero + 4 message thumbnails + 3 avatars
    for (const src of sources) {
      expect(src).toContain('picsum.photos/seed/congregate-')
    }
    const seeds = new Set(sources.map((src) => src!.match(/seed\/(congregate-[^/]+)\//)?.[1]))
    expect(seeds.size).toBe(8)
  })

  it('defaults to light mode', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('congregate-dark')).toBe('0')
  })
})
