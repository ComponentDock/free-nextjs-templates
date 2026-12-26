import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections in order within the standard landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(
      within(main).getAllByRole('heading', { name: /Switzerland famous/ }).length,
    ).toBeGreaterThan(0)
    expect(within(main).getByRole('heading', { name: /Traveler & Blogger/ })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Destination' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders key sections end to end', () => {
    render(<Page />)

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Nomad' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Continue Reading/ }).length).toBeGreaterThan(1)
    expect(screen.getByRole('heading', { name: 'Popular Articles' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Tag Cloud' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Subscribe to our Newsletter' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Type a keyword and hit enter')).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
