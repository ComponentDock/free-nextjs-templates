import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('composes the ticker bar, sections and footer in the right landmarks', () => {
    render(<Page />)

    const banner = screen.getAllByRole('banner')
    expect(banner).toHaveLength(1)
    // The banner landmark holds the ticker bar and the navigation
    // (ticker items are duplicated for the seamless marquee loop)
    expect(screen.getAllByText('BTC').length).toBeGreaterThan(0)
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
      null, // stats strip (the twin has no id on it)
      'markets',
      'courses',
      'mentors',
      'testimonials',
      'pricing',
      'faq',
      'cta',
    ])
  })

  it('shows the pinned heading structure', () => {
    render(<Page />)
    // h1: the hero headline — 1.
    // h2: Choose Your Market, Master the Markets, Learn from Millionaire
    //     Traders, Traders Who Changed Their Lives, Invest in Your Trading
    //     Future, Common Questions, Ready to Start Your Trading Journey? — 7.
    // h3: 8 market cards + 5 course cards + 4 mentor cards + 3 pricing
    //     plans + "Need a Custom Solution?" + 8 FAQ questions + 4 footer
    //     columns — 33.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(7)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(33)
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
})
