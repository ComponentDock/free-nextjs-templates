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
      main.getByRole('heading', { level: 1, name: /Precise concept design/ }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Most Popular Furnitures' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Alex Complex for esidence' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Some Features that Made us Unique' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Recent Posts from our blog' }),
    ).toBeInTheDocument()

    const footer = screen.getByRole('contentinfo')
    expect(
      within(footer).getByRole('heading', { level: 2, name: 'Newsletter' }),
    ).toBeInTheDocument()
    expect(within(footer).getByText(/All rights reserved/)).toBeInTheDocument()
  })

  it('shows one level-1 heading, five level-2 headings, and seventeen level-3 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Furniture, Projects, Features, Blog
    // (main) + Newsletter (footer) — 5. h3: 3 furniture cards + 4 project
    // captions + 6 feature cards + 3 blog posts (main) + Quick Links
    // (footer) — 17.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(17)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      'about', // furniture
      'projects',
      null, // features band (id-less in the reference)
      'blog',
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
      within(footer).getByText(new RegExp(`© \\d{4} Rafter\\. All rights reserved\\.`)),
    ).toBeInTheDocument()
    const credit = within(footer).getAllByRole('link', { name: 'Component Dock' })
    expect(credit.length).toBeGreaterThanOrEqual(1)
    for (const link of credit) {
      expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    }
  })
})
