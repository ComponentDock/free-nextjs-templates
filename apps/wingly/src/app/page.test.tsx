import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders a full-viewport section with the seeded cloudscape photo background (NO scrim)', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#booking') as HTMLElement
    expect(section).not.toBeNull()
    expect(section.style.backgroundImage).toContain('picsum.photos/seed/wingly-9/1920/1080')
    expect(section.className).toMatch(/min-h-screen/)
    expect(section.className).toMatch(/bg-cover/)
    expect(section.className).toMatch(/bg-center/)
    expect(section.className).toMatch(/items-center/)
    expect(section.className).toMatch(/justify-center/)

    // NO separate overlay scrim — the card's own translucent background
    // provides the contrast (the only aria-hidden nodes are the select
    // arrows and radio circles deep inside the form).
    expect(section.querySelector(':scope > [aria-hidden="true"]')).toBeNull()
  })

  it('vertically centers the full-width dark booking card over the photo', () => {
    render(<Page />)

    const form = screen.getByRole('button', { name: 'Show flights' }).closest('form')
    expect(form).not.toBeNull()

    const card = form!.parentElement as HTMLElement
    expect(card.className).toMatch(/bg-card/)
    expect(card.className).not.toMatch(/max-w/)

    const wrapper = card.parentElement as HTMLElement
    expect(wrapper.className).toMatch(/max-w-\[1140px\]/)
  })

  it('renders NO navbar or headline (single-section form demo)', () => {
    const { container } = render(<Page />)

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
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
