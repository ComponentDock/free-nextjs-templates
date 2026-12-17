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
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Transforming Spaces Into Extraordinary Experiences/,
    )
    expect(
      main.getByRole('heading', { level: 2, name: 'Comprehensive Design Services' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Featured Projects' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'How We Work' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'What Our Clients Say' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Awards & Accolades' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Start Your Design Journey' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Ready to Transform Your Space?' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      'services',
      'portfolio',
      'process',
      'testimonials',
      'awards',
      'faq',
      'contact',
      null, // CTA band (aria-label only)
    ])
  })

  it('shows one level-1 heading, eight level-2 headings, and thirty-four level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Services, Portfolio, Process,
    // Testimonials, Awards, FAQ, Contact, CTA — 8. h3: 6 service cards +
    // 6 portfolio captions + 4 process steps + 6 awards + 5 FAQ
    // questions + 4 contact info cards + 3 footer columns — 34.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(34)
  })

  it('resolves every in-page anchor', () => {
    const { container } = render(<Page />)
    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(0)

    // Every href maps onto a section of this single page, so the dangling
    // set must stay empty — any new untargeted anchor fails.
    const dangling: string[] = []
    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      if (document.getElementById(id) === null) {
        dangling.push(id)
      }
    }
    expect(dangling).toEqual([])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Forma\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
