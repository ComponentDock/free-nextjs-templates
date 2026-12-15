import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all bands, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(within(screen.getByRole('main')).getByRole('heading', { level: 1 })).toHaveTextContent(
      'Specialized Technical Solutions',
    )

    const h2 = within(screen.getByRole('main'))
      .getAllByRole('heading', { level: 2 })
      .map((node) => node.textContent)
    expect(h2).toEqual([
      'Let the number speaks for us.',
      'Our Specialty',
      "Let's grow together",
      'See Our Video',
      'Contact us for quotations',
    ])

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
    // 4 services cards + 5 footer column headings (Company, Navigations,
    // Quick Menu, Europe, USA).
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(9)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual(['home', 'about', 'services', 'news', 'projects', null])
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
      within(footer).getByText(/Copyright © 2026 Anvil\. All Rights Reserved\./),
    ).toBeInTheDocument()
    const credit = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
