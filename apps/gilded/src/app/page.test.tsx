import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /gilded/i })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(within(banner).getByRole('button', { name: 'Open menu' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: /beautiful hair comes from a legendary/i,
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /the house of hair salon & spa/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our services/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /why choose us/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our work/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our experts/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /latest news/i })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /make gilded your number one choice/i }),
    ).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: /opening times/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map(
      (heading) => heading.textContent,
    )

    const expectedOrder = [
      'Beautiful Hair Comes From A Legendary.',
      'The House of Hair Salon & Spa',
      'Our Services',
      'Why Choose Us',
      'Our Work',
      'Our Experts',
      'Latest News',
      'Make Gilded Your Number One Choice',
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
