import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Amber/ })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(within(banner).getByRole('link', { name: /Make an Appointment/i })).toHaveAttribute(
      'href',
      '#contact',
    )

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: /Best Barber in your Town/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', {
        name: /Experienced and Traditional Stylish Barber Shop/i,
      }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our service/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Gallery' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /Watch the Video How we Work\?/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Cutter Masters' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'How to Find Us' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Navigation' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Newsletter' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    const expectedOrder = [
      'Best Barber in your Town',
      'Experienced and Traditional Stylish Barber Shop',
      'our service',
      'Our Gallery',
      'Watch the Video How we Work?',
      'Our Cutter Masters',
      'How to Find Us',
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
