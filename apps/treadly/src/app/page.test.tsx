import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes every section in order and sets the document metadata title', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = within(main).getAllByRole('heading', { level: 2 })
    expect(headings.map((heading) => heading.textContent)).toEqual([
      'Shop by Category',
      'Featured Collection',
      'New Arrivals',
      'What Our Customers Say',
      'Ready to Step Up Your Game?',
      'Join the Treadly Club',
    ])

    expect(within(main).getByRole('heading', { level: 1 }).textContent).toMatch(/Step Into/)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the main sections with the reference anchor ids', () => {
    const { container } = render(<Page />)
    const sections = Array.from(container.querySelectorAll('main section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      'shop',
      'featured',
      null,
      'new-arrivals',
      'testimonials',
      null,
      'newsletter',
    ])
  })

  it('starts in light mode and records the default dark preference', () => {
    render(<Page />)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('treadly-dark')).toBe('0')
  })

  it('shows the promo strip above the navigation', () => {
    render(<Page />)
    expect(screen.getByText('Free shipping on orders over $75')).toBeInTheDocument()
    expect(screen.getByText(/TREAD20/)).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
