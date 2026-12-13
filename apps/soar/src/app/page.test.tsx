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
    expect(heading.textContent).toMatch(/Design\.\s+Development\.\s+Hosting\./)

    expect(
      screen.getByRole('heading', { level: 2, name: /Get A Domain Name/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Why choose us/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Our Best Pricing/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /Some fun facts/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /satisfied customer says/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /How it works/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Subscribe to our Newsletter/i }),
    ).toBeInTheDocument()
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
      'domain',
      'services',
      'pricing',
      'fun-facts',
      'testimonials',
      'how-it-works',
      'newsletter',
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

  it('renders the Soar brand and credits Component Dock', () => {
    const { container } = render(<Page />)
    const html = container.innerHTML.toLowerCase()

    // The negative provenance check (no source-site name anywhere in
    // apps/soar) is enforced repo-wide by the grep gate; here the page
    // itself must carry the brand and the marketplace credit.
    expect(html).toContain('soar')
    expect(html).toContain('componentdock.com')
  })
})
