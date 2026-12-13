import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toMatch(/I love to/)

    expect(
      screen.getByRole('heading', { level: 2, name: /fully featured text services platform/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /revenue channel/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Recent Works/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /satisfied customer says/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Our achievements/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Recent Blog/i })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map(
      (section) => section.id || section.getAttribute('aria-label'),
    )
    expect(sections).toEqual([
      'home',
      'services',
      'cta',
      'works',
      'testimonials',
      'achievements',
      'blog',
    ])
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)

    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(10)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0)
  })

  it('renders the Verve brand and credits Component Dock', () => {
    const { container } = render(<Page />)
    const html = container.innerHTML.toLowerCase()

    // The negative provenance check (no source-site name anywhere in
    // apps/verve) is enforced repo-wide by the grep gate; here the page
    // itself must carry the brand and the marketplace credit.
    expect(html).toContain('verve')
    expect(html).toContain('componentdock.com')
  })
})
