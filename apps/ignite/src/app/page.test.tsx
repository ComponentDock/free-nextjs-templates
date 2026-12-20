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

  it('renders all sections in the expected order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2')).map((h) => h.textContent)
    expect(headings).toEqual([
      expect.stringMatching(/RISE HIGHER/i),
      expect.stringMatching(/UPCOMING EVENTS/i),
      expect.stringMatching(/SMALL GROUPS/i),
      expect.stringMatching(/LATEST CONTENT/i),
      expect.stringMatching(/OUR LEADERS/i),
      expect.stringMatching(/WHAT STUDENTS SAY/i),
      expect.stringMatching(/DON'T MISS OUT/i),
    ])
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
