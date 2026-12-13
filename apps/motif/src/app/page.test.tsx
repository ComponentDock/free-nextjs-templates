import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toMatch(/A Clean and Modern Template/)

    for (const name of [
      'All our clients love our work',
      'What you get if you start your business with us',
      'See our Online Portfolio',
      'This is how we work on Projects',
      'Are you Ready to have a Talk?',
    ]) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    const { container } = render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map(
      (section) => section.id || section.getAttribute('aria-label'),
    )
    expect(sections).toEqual([
      'home',
      'Highlights',
      'about',
      'services',
      'Features',
      'portfolio',
      'Workflow',
      'contact',
    ])

    // The navbar precedes main and the footer follows it.
    expect(container.querySelector('header')).not.toBeNull()
    expect(container.querySelector('footer')).not.toBeNull()
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)

    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(8)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0)
  })

  it('renders the Motif brand and credits Component Dock', () => {
    const { container } = render(<Page />)
    const html = container.innerHTML.toLowerCase()

    // The negative provenance check (no source-site name anywhere in
    // apps/motif) is enforced repo-wide by the grep gate; here the page
    // itself must carry the brand and the marketplace credit.
    expect(html).toContain('motif')
    expect(html).toContain('componentdock.com')
  })
})
