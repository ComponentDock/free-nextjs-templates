import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = []
  callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    MockIntersectionObserver.instances.push(this)
  }

  readonly root = null
  readonly rootMargin = ''
  readonly thresholds = [0]

  observe() {}
  unobserve() {}
  disconnect() {}

  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  MockIntersectionObserver.instances = []
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Page', () => {
  it('composes the navbar, all sections, and the footer with the correct landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toBe('Find Your Dream Job')

    const expectedH2s = [
      'Latest Opportunities',
      'Explore by Category',
      'Companies Hiring Now',
      'Your Path to Success',
      'Success Stories',
      'Frequently Asked Questions',
      'Never Miss an Opportunity',
      'Ready to Take the Next Step?',
    ]
    for (const name of expectedH2s) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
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
      'jobs',
      'categories',
      'companies',
      'how-it-works',
      'testimonials',
      'faq',
      'alerts',
      null, // CTA (the twin has no id on it)
    ])
  })

  it('shows the pinned heading structure', () => {
    render(<Page />)
    // h1: the hero headline — 1.
    // h2: Latest Opportunities, Explore by Category, Companies Hiring
    //     Now, Your Path to Success, Success Stories, Frequently Asked
    //     Questions, Never Miss an Opportunity, Ready to Take the Next
    //     Step? — 8.
    // h3: 6 job cards + 8 category cards + 6 company cards + 3 steps +
    //     5 FAQ questions + 4 footer columns — 32.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(32)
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
    expect(sources.length).toBe(13) // 6 job logos + 6 company logos + 1 visible avatar
    for (const src of sources) {
      expect(src).toContain('picsum.photos/seed/jobfield-')
    }
    const seeds = new Set(sources.map((src) => src!.match(/seed\/(jobfield-[^/]+)\//)?.[1]))
    expect(seeds.size).toBe(13)
  })

  it('defaults to light mode', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('jobfield-theme')).toBe('light')
  })

  it('renders the cookie consent dialog and the back-to-top button', () => {
    render(<Page />)

    expect(screen.getByRole('region', { name: 'Cookie consent' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back to top' })).toBeInTheDocument()
  })
})
