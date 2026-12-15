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
      'Terracotta Latest Project',
    )

    const h2 = within(screen.getByRole('main'))
      .getAllByRole('heading', { level: 2 })
      .map((node) => node.textContent)
    expect(h2).toEqual(['About Us', 'Our Service', 'Our Project', 'Blog Post', 'Melbourne'])

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
    // 3 feature cards + 6 services + 6 projects + 6 blog authors + 3 contact
    // details + 4 footer columns.
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(28)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual(['home', null, 'about', 'service', 'project', 'blog', 'contact'])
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
      within(footer).getByText(/© 2026 Terracotta\. All rights reserved\./),
    ).toBeInTheDocument()
    const credit = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
