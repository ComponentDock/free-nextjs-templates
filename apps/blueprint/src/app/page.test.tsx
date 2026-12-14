import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Take on your biggest projects and goals',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Collaborate with your design team in a new way',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Real template creation' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Finish template creation' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'News from our Blog' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Already trusted by over 10,000 users' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Pricing' })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map(
      (section) => section.id || section.getAttribute('aria-label'),
    )
    expect(sections).toEqual([
      'home',
      'works',
      'works-band',
      'services',
      'Stats',
      'blog',
      'Trust',
      'pricing',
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

  it('credits Component Dock in the footer', () => {
    render(<Page />)

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
