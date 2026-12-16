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
    expect(main.getByRole('heading', { level: 1, name: /Exterior Building/ })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Services' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Get started' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Portfolio' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Clients Says' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Choose your plan' })).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(
      within(footer).getByRole('heading', { level: 2, name: 'Contact Us' }),
    ).toBeInTheDocument()
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('shows one level-1 heading, six level-2 headings, and sixteen level-3 headings', () => {
    render(<Page />)
    // h1: the hero slide title. h2: Services, Get started, Portfolio,
    // Clients Says, Choose your plan (main) + Contact Us (footer) — 6.
    // h3: 4 service cards + 8 portfolio cards + 3 plan names (main) +
    // Quick Links (footer) — 16.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(6)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(16)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero slider
      'about', // counter band
      'services',
      null, // quote band
      'portfolio',
      'testimonials',
      'pricing',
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
    expect(
      within(footer).getByText(new RegExp(`© \\d{4} Bastion\\. All rights reserved\\.`)),
    ).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
