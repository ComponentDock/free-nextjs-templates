import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Stylely/ })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: 'Good Look Guaranteed' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Connect with your dream style' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Service Expectation' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'What We Offer' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Pricing Plan' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'What Clients Say' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Meet Our Artist' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Make an Appointment' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Latest Style News' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Newsletter' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Contact us' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (services, offers, team, blog) interleave with the
    // section headings, so assert each section heading appears after the
    // previous one rather than as one contiguous list.
    const expectedOrder = [
      'Good Look Guaranteed',
      'Connect with your dream style',
      'Service Expectation',
      'What We Offer',
      'Pricing Plan',
      'What Clients Say',
      'Meet Our Artist',
      'Make an Appointment',
      'Latest Style News',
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
