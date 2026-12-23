import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections and footer in their landmarks', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /modish/i })).toBeInTheDocument()
    expect(within(banner).getByRole('link', { name: /shopping cart/i })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: /denim jackets/i,
      }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /fast secure payments/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /latest products/i })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /browse top selling products/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /striped shirts/i })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: /questions/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map(
      (heading) => heading.textContent,
    )

    const expectedOrder = [
      'denim jackets',
      'Fast Secure Payments',
      'Latest Products',
      'Browse Top Selling Products',
      'Striped Shirts',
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
