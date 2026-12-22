import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Slick/ })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: "WE'RE THE LAST OF BREED." }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'ABOUT Our STORY' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'OUR TOP PRICES' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'All We Do for You' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Services' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Instagram' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Customers Say About Us' }),
    ).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Contact Info' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Opening Hours' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (services, category panels) interleave with the
    // section headings, so assert each section heading appears after the
    // previous one rather than as one contiguous list.
    const expectedOrder = [
      "WE'RE THE LAST OF BREED.",
      'ABOUT Our STORY',
      'OUR TOP PRICES',
      'All We Do for You',
      'Our Services',
      'Instagram',
      'Customers Say About Us',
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
