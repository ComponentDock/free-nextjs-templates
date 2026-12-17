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
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(/Crafted with Passion/)
    expect(main.getByRole('heading', { level: 2, name: 'Our Menu' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'From Portland, With Love' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'From Origin to Cup' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Take It Home' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'What People Are Saying' }),
    ).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Join the Club' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      null, // hero (no id in the reference)
      'menu',
      'story',
      'process',
      'shop',
      null, // testimonials band (no id in the reference)
      'join',
    ])
  })

  it('shows one level-1, six level-2, thirteen level-3, and twelve level-4 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Menu, Story, Process, Shop, Testimonials,
    // Newsletter — 6. h3: 3 menu categories + 4 process steps + 3 shop
    // products + 3 footer columns — 13. h4: 9 drink names + Hours /
    // Contact / Flagship Location — 12.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(6)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(13)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(12)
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
    expect(within(footer).getByText(/© 2026 Mocha\. All rights reserved\./)).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
