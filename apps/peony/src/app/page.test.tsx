import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /peony/i })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(within(banner).getByRole('button', { name: 'Open menu' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: /get pretty look/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /a world class beauty salon company/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /the beauty is not luxurious imagination/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /make an appointment/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /stylist/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /working on a salon/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our prices/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /happy customer/i })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(
      within(contentinfo).getByRole('heading', { name: /have a questions/i }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map(
      (heading) => heading.textContent,
    )

    const expectedOrder = [
      'Get Pretty Look',
      'A World Class Beauty Salon Company',
      'The beauty is not luxurious imagination',
      'Make an Appointment',
      'Stylist',
      'Working on a Salon',
      'Our Prices',
      'Happy Customer',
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
