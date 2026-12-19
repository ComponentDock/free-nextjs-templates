import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

afterEach(() => {
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('renders the full page composition with landmark structure', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute(
      'href',
      '#main',
    )

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: 'Zenith home' })).toBeInTheDocument()
    expect(within(banner).getAllByRole('link', { name: 'Get Started' }).length).toBeGreaterThan(0)

    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main')
    const level1 = screen.getByRole('heading', { level: 1 })
    expect(level1.textContent).toMatch(/Build better products/)
    for (const heading of [
      'Everything you need to ship faster',
      'Simple, transparent pricing',
      'Loved by teams worldwide',
      'Ready to transform your workflow?',
    ]) {
      expect(within(main).getByRole('heading', { level: 2, name: heading })).toBeInTheDocument()
    }

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Zenith/i)).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual(['home', 'features', 'pricing', 'testimonials', 'cta'])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('zenith-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
