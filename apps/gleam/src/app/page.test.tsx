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
      'Get your estimated price in seconds',
      'Cleaning Services for Every Need',
      'Choose Your Clean',
      'See the Difference',
      'What Our Clients Say',
      'Ready for a Spotless Space?',
      'Frequently Asked Questions',
      'Get in Touch',
    ])

    expect(within(main).getByRole('heading', { level: 1 }).textContent).toMatch(
      /Professional Cleaning/,
    )
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
  })

  it('renders the main sections with the reference anchor ids', () => {
    const { container } = render(<Page />)
    const sections = Array.from(container.querySelectorAll('main section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      null,
      null,
      'services',
      'pricing',
      null,
      'testimonials',
      null,
      'faq',
      'contact',
    ])
  })

  it('starts in light mode and records the default dark preference', () => {
    render(<Page />)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('gleam-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
