import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    const main = within(screen.getByRole('main'))
    expect(
      main.getByRole('heading', { level: 1, name: /We Love Modern Designs/ }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: /Our Services/ })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: /Featured Projects/ })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: /Our Architect Team/ })).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('heading', { name: /Newsletter/ })).toBeInTheDocument()
  })

  it('shows one level-1 heading, eight level-2 headings, and 24 level-3 headings', () => {
    render(<Page />)
    // h1: the hero's current slide. h2: About, Work flow, Services,
    // Projects, Testimonials, Team, Blog, Clients. h3: 3 workflow steps +
    // 4 services + 8 project cards + 3 team members + 3 blog posts +
    // 3 footer columns.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(24)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      null, // hero slider
      'about',
      null, // stats band
      null, // work flow
      'services',
      'projects',
      null, // testimonials
      'team',
      'blog',
      null, // clients
    ])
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
    expect(within(footer).getByText(/© 2026 Tessera\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
