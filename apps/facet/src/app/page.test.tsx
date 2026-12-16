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
    expect(
      main.getByRole('heading', {
        level: 1,
        name: 'We have a passion in creating new and unique spaces',
      }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Be Part of our Business' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Since we started work in 1980' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Our Projects' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Behind those Beautiful Works' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Read Our Stories' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Contact Us' })).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('shows one level-1 heading, six level-2 headings, and twenty-two level-3 headings', () => {
    render(<Page />)
    // h1: the hero. h2: CTA, Stats, Projects, Team, Blog, Contact. h3: 3
    // services + 4 project cards + 5 team members + 3 blog posts + 3
    // contact cards in main (18), plus 4 footer column headings (Connect,
    // Links, Services, Have a Questions?) — 22 in total.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(6)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(22)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      'about', // services
      null, // CTA band
      null, // stats band
      'projects',
      'team',
      'blog',
      'contact',
    ])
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
    expect(within(footer).getByText(/© 2026 Facet\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
