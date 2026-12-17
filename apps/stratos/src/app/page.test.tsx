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
      main.getByRole('heading', { level: 1, name: /Deploy at the Speed of Light/ }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Everything You Need to Ship' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Loved by Developers' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Ready to Ship Faster?' }),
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
      null, // stats band (no id in the reference)
      'services',
      'testimonials',
      'faq',
      'cta',
    ])
  })

  it('shows one level-1, four level-2, and fourteen level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Features, Testimonials, FAQ, CTA — 4.
    // h3: 6 feature cards + 5 FAQ questions + 3 footer columns — 14.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(14)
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
    expect(within(footer).getByText('© 2026 Stratos. All rights reserved.')).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
