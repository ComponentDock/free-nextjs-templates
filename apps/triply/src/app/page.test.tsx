import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders the full-viewport booking section with photo background, scrim and centered card', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#booking') as HTMLElement
    expect(section).not.toBeNull()
    expect(section.className).toMatch(/min-h-screen/)
    expect(section.className).toMatch(/bg-cover/)
    expect(section.className).toMatch(/bg-center/)
    expect(section.style.backgroundImage).toContain('picsum.photos/seed/triply-1')

    // 70% black scrim over the photo (decorative, aria-hidden overlay).
    const scrim = section.querySelector('[aria-hidden="true"]') as HTMLElement
    expect(scrim).not.toBeNull()
    expect(scrim.className).toMatch(/absolute/)
    expect(scrim.className).toMatch(/bg-black\/70/)

    const form = section.querySelector('form') as HTMLFormElement
    expect(form).not.toBeNull()
  })

  it('renders the booking form inside the main landmark', () => {
    const { container } = render(<Page />)

    const main = screen.getByRole('main')
    const form = container.querySelector('form') as HTMLFormElement
    expect(form).not.toBeNull()
    expect(main.contains(form)).toBe(true)
  })

  it('renders no navbar (single-section demo)', () => {
    render(<Page />)

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
  })

  it('renders the Component Dock credit footer', () => {
    render(<Page />)

    const footer = screen.getByRole('contentinfo')
    const link = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
