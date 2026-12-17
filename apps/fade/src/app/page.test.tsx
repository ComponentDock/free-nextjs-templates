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
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(/Crafting Style/)
    expect(main.getByRole('heading', { level: 2, name: 'Our Service Menu' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Meet Your Barbers' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'The Fade Difference' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'See the Difference' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'What Our Clients Say' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Ready for Your Best Cut Yet?' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Get In Touch' })).toBeInTheDocument()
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
      'team',
      'why-us',
      'results',
      'testimonials',
      null, // CTA band (aria-label only)
      'faq',
      'contact',
    ])
  })

  it('shows one level-1 heading, eight level-2 headings, and thirty-three level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Services, Team, Why Us, Results,
    // Testimonials, CTA, FAQ, Contact — 8. h3: 11 service cards + 3
    // barbers + 4 features + 2 results + 5 FAQ questions + 4 contact info
    // cards + 4 footer columns — 33.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(33)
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
    expect(within(footer).getByText(/© 2026 Fade\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
