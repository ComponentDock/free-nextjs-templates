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
    expect(main.getByRole('heading', { level: 1, name: /Forge Your Future/ })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Browse by Category' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Featured Courses' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Everything You Need to Succeed' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Learn from Industry Leaders' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'What Our Learners Say' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Choose Your Learning Path' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Ready to Start Your Learning Journey?' }),
    ).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('shows one level-1 heading, seven level-2 headings, and thirty-two level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Categories, Courses, Features, Instructors,
    // Testimonials, Pricing, CTA band (main) — 7. h3: 1 hero course card +
    // 8 categories + 5 courses + 6 features + 5 instructors + 3 plans
    // (main) + 4 footer columns — 32.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(7)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(32)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      'categories',
      'courses',
      null, // features band (id-less in the reference)
      'instructors',
      null, // testimonials band (id-less in the reference)
      'pricing',
      null, // CTA band (id-less in the reference)
    ])
  })

  it('resolves every in-page anchor except the reference’s three known gaps', () => {
    const { container } = render(<Page />)
    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(0)

    // The reference keeps hrefs for the source design's separate pages —
    // About (#about), Sign in (#login), and Get Started (#signup) — without
    // in-page targets. Assert the dangling set stays exactly these, so any
    // NEW untargeted anchor fails the gate.
    const dangling = new Set<string>()
    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      if (document.getElementById(id) === null) {
        dangling.add(id)
      }
    }
    expect(Array.from(dangling).sort()).toEqual(['about', 'login', 'signup'])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(
      within(footer).getByText(new RegExp(`© \\d{4} Schola\\. All rights reserved\\.`)),
    ).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
