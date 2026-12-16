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
      /I design & build digital experiences/,
    )
    expect(main.getByRole('heading', { level: 2, name: 'About Me' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'My Expertise' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Featured Work' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Career Journey' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'What Clients Say' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: "Let's Work Together" })).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      'about',
      'skills', // expertise
      'projects',
      'experience',
      'testimonials',
      'faq',
      'contact',
    ])
  })

  it('shows one level-1 heading, seven level-2 headings, and fourteen level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: About, Expertise, Featured Work,
    // Experience, Testimonials, FAQ, Contact (main) — 7. h3: 3 skill
    // cards + 4 project cards + 4 roles + 3 footer columns — 14.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(7)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(14)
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
    expect(
      within(footer).getByText(new RegExp(`© \\d{4} Arlo\\. All rights reserved\\.`)),
    ).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
