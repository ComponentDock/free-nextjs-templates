import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes the ticker, navbar, all sections, and footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(banner).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toContain('Invest Smarter')

    const expectedH2s = [
      'Everything You Need to Invest Confidently',
      'Trade Multiple Asset Classes',
      'Your Assets Are Protected & Secure',
      'Simple, Transparent Pricing',
      'Loved by 12 Million+ Investors',
      'Frequently Asked Questions',
      'Ready to Start Building Wealth?',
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
      null,
      'invest',
      'markets',
      null,
      'pricing',
      null,
      'faq',
      null,
    ])
  })

  it('defaults to light mode', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('tradewell-theme')).toBe('light')
  })

  it('renders the market ticker bar', () => {
    render(<Page />)

    expect(screen.getAllByText('SPY').length).toBeGreaterThan(0)
    expect(screen.getByText('Markets Open')).toBeInTheDocument()
  })

  it('renders without IntersectionObserver errors', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    render(<Page />)

    expect(screen.getByRole('main')).toBeInTheDocument()
    vi.unstubAllGlobals()
  })
})
