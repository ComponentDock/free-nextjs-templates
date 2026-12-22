import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Bloom/ })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: 'Beauty Salon' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Beauty Experts' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Save up to 25% Off' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Work' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Beauty Pricing' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Recent From Blog' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Make an Appointment' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(
      within(contentinfo).getByRole('heading', { name: 'Have A Questions?' }),
    ).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Spa Center' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (team, pricing, blog) interleave with the section
    // headings, so assert each section heading appears after the
    // previous one rather than as one contiguous list.
    const expectedOrder = [
      'Beauty Salon',
      'Skin & Beauty Care',
      'Our Beauty Experts',
      'Save up to 25% Off',
      'Our Work',
      'Beauty Pricing',
      'Recent From Blog',
      'Make an Appointment',
    ]
    let previous = -1
    for (const title of expectedOrder) {
      const index = headings.findIndex((text, position) => position > previous && text === title)
      expect(index, `heading "${title}" is missing or out of order`).toBeGreaterThan(previous)
      previous = index
    }
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
