import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections, and footer in their landmarks', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /terra/i })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: /beauty & spa wellness/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Beauty Anywhere Anytime' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Our Beauty & Spa Services' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Discover the Best Beauty Salon Center' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Get Our Package Pricing' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Make An Appointment' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'What Customers Saying' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Recent From Blog' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Services' })).toBeInTheDocument()
    expect(
      within(contentinfo).getByRole('heading', { name: 'Have a Questions?' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    // Stats and Testimony are aria-labelled bands without ids (as in the twin).
    expect(sections.map((section) => section.id)).toEqual([
      'home',
      'about',
      'services',
      'featured',
      '',
      'team',
      'gallery',
      'pricing',
      'contact',
      '',
      'blog',
    ])
    expect(sections[4]).toHaveAttribute('aria-label', 'Our numbers')
    expect(sections[9]).toHaveAttribute('aria-label', 'What Customers Saying')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
