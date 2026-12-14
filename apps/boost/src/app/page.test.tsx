import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    expect(within(main).getByRole('heading', { level: 1 })).toHaveTextContent(
      'Boost Productivity with Boost',
    )
    expect(within(main).getByRole('heading', { name: 'The Features' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'More Features' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'What People Says' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Pricing for All' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'News & Updates' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Get In Touch' })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) => section.id)
    expect(sections).toEqual([
      'home',
      'features',
      'more',
      'testimonials',
      'pricing',
      'blog',
      'contact',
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
