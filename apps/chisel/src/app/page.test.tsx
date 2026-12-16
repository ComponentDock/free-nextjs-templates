import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    const main = within(screen.getByRole('main'))
    expect(main.getByRole('heading', { level: 1, name: /We are Chisel/ })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: /Blog Posts/ })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: /Portfolio/ })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 3, name: 'Construction Consultation' }),
    ).toBeInTheDocument()
    expect(main.getByText('James Anderson')).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('shows one level-1 heading, four level-2 headings, and 16 level-3 headings', () => {
    render(<Page />)
    // h1: the hero. h2: About, Services, Portfolio, Blog. h3: 6 services +
    // 1 portfolio project + 4 blog posts + 5 footer columns (Home,
    // Practice Area, Services, Contact, Connect).
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(16)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      null, // stats band
      'about',
      'services',
      'portfolio',
      null, // testimonials
      'blog',
    ])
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
    expect(within(footer).getByText(/© 2026 Chisel\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
