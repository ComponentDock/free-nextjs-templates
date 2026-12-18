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
  MockIntersectionObserver.instances = []
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Page', () => {
  it('renders the full page composition with landmark structure', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute(
      'href',
      '#main',
    )

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: 'Sentient home' })).toBeInTheDocument()
    expect(within(banner).getAllByRole('link', { name: 'Try Free' }).length).toBeGreaterThan(0)

    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main')
    const level1 = screen.getByRole('heading', { level: 1 })
    expect(level1.textContent).toMatch(/Build Intelligent Apps/)
    for (const heading of [
      'AI That Actually Works',
      'From Data to Intelligence in Minutes',
      'AI for Every Industry',
      'Usage-based pricing that scales',
      'Built by Developers, for Developers',
      'Trusted by AI-first teams',
      'Frequently Asked Questions',
      'The Future of AI is Here',
    ]) {
      expect(within(main).getByRole('heading', { level: 2, name: heading })).toBeInTheDocument()
    }

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Sentient/i)).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      null,
      'capabilities',
      'how-it-works',
      'use-cases',
      'pricing',
      'developers',
      'testimonials',
      'faq',
      'cta',
    ])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('sentient-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
