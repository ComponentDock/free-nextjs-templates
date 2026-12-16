import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the brand header, portfolio, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    // The reference page carries no h1 — its headings are h2/h3 only.
    expect(screen.queryAllByRole('heading', { level: 1 })).toHaveLength(0)
    // h2: sr-only "Portfolio" + footer "Trellis"; h3: "Connect with us" + "Navigation".
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    // The portfolio grid is the only band on this page.
    expect(sections).toEqual(['portfolio'])
    expect(screen.getByRole('banner').id).toBe('home')
    expect(screen.getByRole('contentinfo').id).toBe('contact')
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)

    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(0)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Trellis\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
