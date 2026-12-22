import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /vitalis/i })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(within(banner).getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(within(banner).getByRole('button', { name: 'Open menu' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: /take the world's best quality treatment/i,
      }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /consultation/i })).toBeInTheDocument()
    expect(within(main).getAllByRole('heading', { name: /offer for you/i })).toHaveLength(2)
    expect(within(main).getByRole('heading', { name: /our expert doctors/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /skin care tips/i })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: /subscribe/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map(
      (heading) => heading.textContent,
    )

    const expectedOrder = [
      "Take the world's best quality Treatment",
      'Consultation',
      'Offer for you',
      'Our Expert Doctors',
      'Skin care tips',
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
