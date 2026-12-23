import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the skip link, header, sections and footer in their landmarks', () => {
    const { container } = render(<Page />)
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
      'href',
      '#main',
    )

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: 'Serenity home' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: /spa & beauty center/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Benefits of Doing Spa & Massage' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Spa & Wellness Services' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Signature Treatments' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Massage Therapies' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Pricing Treatments' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Successful Stories' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Recent Posts' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'See the latest photos' })).toBeInTheDocument()

    // The testimony blockquotes also carry a <footer> (attribution), so
    // select the page footer by its id rather than by role alone.
    const contentinfo = container.querySelector('footer#contact')
    expect(contentinfo).not.toBeNull()
    expect(
      within(contentinfo as HTMLElement).getByRole('heading', { name: 'Popular Links' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual([
      'home',
      'about',
      'services',
      'treatments',
      'therapies',
      'pricing',
      'testimony',
      'counter',
      'blog',
      'gallery',
    ])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
