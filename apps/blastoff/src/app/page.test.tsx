import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes the navbar, all sections, and footer in landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toContain('Ship products')
    expect(heading.textContent).toContain('10x faster')
  })

  it('renders all section headings in order', () => {
    render(<Page />)

    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)

    expect(headings).toEqual([
      'Everything you need to ship',
      'From idea to production in minutes',
      'Works with your favorite tools',
      'Simple, transparent pricing',
      'Trusted by fast-moving startups',
      'Frequently Asked Questions',
      'Ready to launch faster?',
    ])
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
      'features',
      'how-it-works',
      'integrations',
      'pricing',
      'testimonials',
      'faq',
      'waitlist',
    ])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('blastoff-dark')).toBe('0')
  })

  it('renders the stats band and hero mockup', () => {
    render(<Page />)

    expect(screen.getByText('2,000+')).toBeInTheDocument()
    expect(screen.getByText('4.9')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Key statistics' })).toBeInTheDocument()
    const photo = document.querySelector<HTMLImageElement>('img[src*="blastoff-1"]')
    expect(photo).not.toBeNull()
  })
})
