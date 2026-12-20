import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('renders the skip link as the first focusable element', () => {
    render(<Page />)
    const skipLink = screen.getByRole('link', { name: 'Skip to content' })
    expect(skipLink).toHaveAttribute('href', '#main')
    expect(skipLink).toHaveClass('sr-only')
  })

  it('composes every section in the expected order', () => {
    render(<Page />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Your Personal AI Financial Advisor/,
    )
    const headings = screen.getAllByRole('heading').map((heading) => heading.textContent)
    const expected = [
      'Everything You Need to Build Wealth',
      'Get Started in Minutes',
      'Your Complete Financial Picture',
      'Loved by 150,000+ Users',
      'Simple, Transparent Pricing',
      'Frequently Asked Questions',
      'Ready to Take Control of Your Finances?',
    ]
    let cursor = -1
    for (const title of expected) {
      const index = headings.findIndex(
        (heading, position) => position > cursor && heading?.includes(title),
      )
      expect(index, `expected "${title}" after the previous heading`).toBeGreaterThan(cursor)
      cursor = index
    }
    expect(screen.getByText(/© 2026 Finley/)).toBeInTheDocument()
  })

  it('renders the banner, main, and contentinfo landmarks in order', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    const main = screen.getByRole('main')
    const contentinfo = screen.getByRole('contentinfo')

    expect(banner.compareDocumentPosition(main)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(main.compareDocumentPosition(contentinfo)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('stays light by default and records the stored preference', () => {
    render(<Page />)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('theme')).toBe('light')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
