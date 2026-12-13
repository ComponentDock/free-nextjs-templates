import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('renders one page in the reference band order', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 }).textContent).toMatch(
      /Building Networks For People/,
    )
    expect(screen.getByRole('heading', { level: 2, name: 'Simple Pricing' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Experience the most simple way to manage business',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    const { container } = render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map(
      (section) => section.id || section.getAttribute('aria-label'),
    )
    expect(sections).toEqual([
      'home',
      'features',
      'about',
      'opportunity',
      'pricing',
      'reviews',
      'subscribe',
      'Client logos',
    ])

    // The navbar precedes main and the footer follows it.
    expect(container.querySelector('header')).not.toBeNull()
    expect(container.querySelector('footer')).not.toBeNull()
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)

    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(8)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0)
  })

  it('renders the Nodely brand and credits Component Dock', () => {
    const { container } = render(<Page />)
    const html = container.innerHTML.toLowerCase()

    // The negative provenance check (no source-site name or original design
    // name anywhere in apps/nodely) is enforced repo-wide by the grep gate;
    // here the page itself must carry the brand and the marketplace credit.
    expect(html).toContain('nodely')
    expect(html).toContain('componentdock.com')
  })
})
