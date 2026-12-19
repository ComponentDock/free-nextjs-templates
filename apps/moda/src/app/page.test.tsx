import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes all sections in the expected order with proper landmarks', () => {
    const { container } = render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /skip to main content/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Elevate Your Everyday Style',
    )
    // section headings in the main landmark, in the spec's exact order
    const headings = Array.from(container.querySelectorAll('main h2')).map((node) =>
      node.textContent?.trim(),
    )
    expect(headings).toEqual([
      'Featured Products',
      'Shop by Category',
      'Just Dropped',
      'Season Sale',
      'What Our Customers Say',
      'Get 20% Off Your First Order',
    ])
    // announcement bar renders above the header, testimonials inside main
    const main = container.querySelector('main')!
    expect(container.textContent).toContain('Free shipping on orders over $100')
    expect(main.textContent).toContain('Trustpilot')
  })

  it('renders the main sections with the reference anchor ids', () => {
    const { container } = render(<Page />)
    const sections = Array.from(container.querySelectorAll('main section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      null,
      null,
      'featured',
      'categories',
      'new-arrivals',
      'sale',
      'about',
      null,
    ])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('moda-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
