import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders a full-viewport section with the full-bleed night-cityscape photo background', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#booking') as HTMLElement
    expect(section).not.toBeNull()
    expect(section.style.backgroundImage).toContain(
      'picsum.photos/seed/restly-metropolis/1920/1080',
    )
    expect(section.className).toMatch(/min-h-screen/)
    expect(section.className).toMatch(/bg-cover/)
    expect(section.className).toMatch(/bg-center/)
    expect(section.className).toMatch(/items-center/)
    expect(section.className).toMatch(/justify-center/)

    // NO separate overlay scrim — the translucent-white fields provide their
    // own contrast (the only aria-hidden nodes are the select arrows deep
    // inside the form).
    expect(section.querySelector(':scope > [aria-hidden="true"]')).toBeNull()
  })

  it('renders the centered white serif headline above the form', () => {
    render(<Page />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Make Your Reservation')
    expect(heading.className).toMatch(/text-center/)
    expect(heading.className).toMatch(/font-serif/)
    expect(heading.className).toMatch(/text-\[52px\]/)
    expect(heading.className).toMatch(/font-bold/)
    expect(heading.className).toMatch(/text-white/)
    expect(heading.className).toMatch(/mb-\[30px\]/)
  })

  it('renders NO navbar and a single-section demo page', () => {
    const { container } = render(<Page />)

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(container.querySelectorAll('section')).toHaveLength(1)
    expect(container.querySelector('main')).not.toBeNull()
  })

  it('closes the page with a Component Dock credit link', () => {
    render(<Page />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()
    expect(footer).toHaveTextContent('More templates at')
    const link = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    expect(footer).toContainElement(link)
  })
})
