import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders a full-viewport section with the seeded beach photo background and NO overlay', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#booking') as HTMLElement
    expect(section).not.toBeNull()
    expect(section.className).toMatch(/min-h-screen/)
    expect(section.className).toMatch(/bg-cover/)
    expect(section.className).toMatch(/bg-center/)
    expect(section.className).toMatch(/items-center/)
    expect(section.style.backgroundImage).toContain('picsum.photos/seed/nestly-paradise/1920/1080')

    // The source photo shows at FULL saturation — no scrim/wash overlay:
    // no overlay div is a direct child of the section (the only
    // aria-hidden nodes are the select arrows deep inside the form).
    expect(section.querySelector(':scope > [aria-hidden="true"]')).toBeNull()
    expect(section.querySelector('.bg-wash')).toBeNull()
  })

  it('renders the white horizontal booking bar vertically centered in the viewport', () => {
    render(<Page />)

    const form = screen.getByRole('button', { name: 'Check availability' }).closest('form')
    expect(form).not.toBeNull()
    expect(form!.className).toMatch(/bg-white/)
  })

  it('renders NO navbar or hero chrome (single-section form demo)', () => {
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
