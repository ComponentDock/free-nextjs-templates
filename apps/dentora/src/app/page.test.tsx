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
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(/Your Smile Deserves/)
    expect(
      main.getByRole('heading', { level: 2, name: 'Comprehensive Dental Care' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Meet Our Dentists' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Modern Care You Can Trust' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'See the Difference' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'What Our Patients Say' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'We Accept Most Insurance Plans' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: /Dental Emergency/ })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Schedule Your Visit' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      null, // stats strip (no id in the reference)
      'services',
      'team',
      'why-us',
      'results',
      'testimonials',
      'insurance',
      null, // emergency CTA band (no id in the reference)
      'faq',
      'contact',
    ])
  })

  it('shows one level-1, nine level-2, and twenty-six level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Services, Team, Why Us, Results,
    // Testimonials, Insurance, Emergency CTA, FAQ, Contact — 9. h3:
    // 6 services + 3 dentists + 4 why-us features + 5 FAQ questions +
    // 4 contact cards + 4 footer columns — 26.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(9)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(26)
    expect(screen.queryAllByRole('heading', { level: 4 })).toHaveLength(0)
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
    expect(within(footer).getByText(/© 2026 Dentora\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
