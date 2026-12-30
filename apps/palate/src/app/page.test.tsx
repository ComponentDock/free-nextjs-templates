import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('renders every Palate section in the twin order (1:1)', () => {
    const { container } = render(<Page />)

    // Top bar + navbar sit above the main content.
    expect(screen.getByText('+ 1235 2355 98')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Palate' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Book a table' })).toBeInTheDocument()

    // Section order inside <main>: hero → about → counter → services →
    // menu → reservation → chefs → testimony.
    const sections = container.querySelectorAll('main section')
    expect(sections).toHaveLength(8)
    expect(sections[0]?.getAttribute('id')).toBe('home')
    expect(sections[1]?.getAttribute('id')).toBe('about')
    expect(sections[4]?.getAttribute('id')).toBe('menu')
    expect(sections[5]?.getAttribute('id')).toBe('reservation')

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the hero headline and both CTAs', () => {
    render(<Page />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Our Delicious Specialties' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Order Now' })).toHaveAttribute('href', '#menu')
    expect(screen.getByRole('link', { name: 'View Menu' })).toHaveAttribute('href', '#menu')
  })

  it('renders the section headings, counter figures and copyright', () => {
    render(<Page />)

    // Script words are aria-hidden, so the H2s carry the accessible names.
    expect(screen.getByRole('heading', { level: 2, name: 'Palate Restaurant' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Catering Services' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Our Menu' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Make Reservation' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Our Master Chef' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Happy Customer' })).toBeInTheDocument()

    // jsdom: IntersectionObserver undefined → final counter values.
    expect(screen.getByText('15,000')).toBeInTheDocument()
    expect(screen.getByText('Happy Customers')).toBeInTheDocument()

    expect(screen.getByText('Open Hours')).toBeInTheDocument()
    expect(screen.getByText('© Palate. All rights reserved.')).toBeInTheDocument()
  })
})
