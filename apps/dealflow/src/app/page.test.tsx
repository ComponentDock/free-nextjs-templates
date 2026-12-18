import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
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
    expect(within(banner).getByRole('link', { name: 'Dealflow home' })).toBeInTheDocument()
    expect(
      within(banner).getAllByRole('link', { name: 'Start Free Trial' }).length,
    ).toBeGreaterThan(0)

    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main')
    const level1 = screen.getByRole('heading', { level: 1 })
    expect(level1.textContent).toMatch(/Close More Deals/)
    for (const heading of [
      'Everything You Need to Sell Smarter',
      'Trusted by Sales Leaders',
      'Talk to Our Sales Team',
      'Frequently Asked Questions',
      'Ready to Close More Deals?',
    ]) {
      expect(within(main).getByRole('heading', { level: 2, name: heading })).toBeInTheDocument()
    }

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Dealflow/i)).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual(['home', 'features', 'testimonials', 'contact', 'faq', null])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('dealflow-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('shows the cookie banner and hides it after dismissal', async () => {
    const user = userEvent.setup()
    render(<Page />)

    expect(screen.getByRole('region', { name: 'Cookie consent' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Accept All' }))
    expect(screen.queryByRole('region', { name: 'Cookie consent' })).not.toBeInTheDocument()
  })
})
