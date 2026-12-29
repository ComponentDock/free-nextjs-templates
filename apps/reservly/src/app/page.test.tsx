import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, hero and footer landmarks in order', () => {
    const { container } = render(<Page />)
    const banner = within(container.querySelector('header') as HTMLElement)
    expect(banner.getByText('Reservly')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toMatch(
      /make your reservation/i,
    )

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Reservly/i)).toBeInTheDocument()
  })

  it('renders the reservation form inside the hero', () => {
    render(<Page />)
    expect(screen.getByRole('button', { name: /check availability/i })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /your destination/i })).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
