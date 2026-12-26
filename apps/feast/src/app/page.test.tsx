import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders the main page title', () => {
    render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Food Catering')
  })

  it('renders all major sections in banner/main/contentinfo landmarks', () => {
    const { container } = render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('navigation', { name: /main navigation/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Our Services' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /watch video/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /popular orders/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /feedback from customers/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /brands love to take our services/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('Component Dock')).toBeInTheDocument()

    // Navbar → Hero → sections → Footer in DOM order.
    const sections = Array.from(container.querySelectorAll('header, main > section, footer')).map(
      (el) => el.tagName.toLowerCase(),
    )
    expect(sections).toEqual([
      'header',
      'section',
      'section',
      'section',
      'section',
      'section',
      'section',
      'footer',
    ])
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: /component dock/i })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
