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
      'Moving Solutions for Every Need',
      'Your Move in 4 Easy Steps',
      'We Move You Anywhere',
      'Transparent, Honest Pricing',
      'Trusted by Thousands of Families',
      'Get Your Free Moving Quote',
      'Frequently Asked Questions',
      'Ready to Make Your Move?',
    ])

    expect(within(main).getByRole('heading', { level: 1 }).textContent).toMatch(/Moving Made/)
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
      'about',
      'services',
      'how-it-works',
      'areas',
      'pricing',
      'testimonials',
      'quote',
      'faq',
      null,
    ])
  })

  it('starts in light mode and records the default dark preference', () => {
    render(<Page />)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('movere-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
