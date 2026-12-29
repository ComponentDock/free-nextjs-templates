import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders the full-viewport booking section on a white page with the centered dark card', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#booking') as HTMLElement
    expect(section).not.toBeNull()
    expect(section.className).toMatch(/min-h-screen/)
    expect(section.className).toMatch(/items-center/)
    expect(section.className).toMatch(/justify-center/)
    // White page behind the card: the section sets no background.
    expect(section.className).not.toMatch(/bg-/)

    const card = section.querySelector('div.relative') as HTMLElement
    expect(card).not.toBeNull()
    expect(card.className).toMatch(/max-w-\[768px\]/)
    expect(card.className).toMatch(/bg-coal/)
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
