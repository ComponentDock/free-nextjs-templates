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
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(/Building Tomorrow's/)
    expect(main.getByRole('heading', { level: 2, name: 'What We Build' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Our Recent Projects' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Project Transformations' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'How We Build' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Building Excellence Since 1998' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'What Our Clients Say' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Request a Free Quote' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: /Ready to Start Your Project/ }),
    ).toBeInTheDocument()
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
      'projects',
      'results',
      'process',
      'about',
      'testimonials',
      'contact',
      'faq',
      null, // amber CTA band (no id in the reference)
    ])
  })

  it('shows one level-1, nine level-2, and twenty-six level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Services, Projects, Results, Process,
    // About, Testimonials, Contact, FAQ, CTA — 9. h3: 6 services +
    // 4 projects + 4 process steps + 5 FAQ questions + 4 contact cards +
    // 3 footer columns — 26.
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
    expect(within(footer).getByText(/© 2026 Parapet\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
