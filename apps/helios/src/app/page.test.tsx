import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    for (const heading of [
      'Power Your Home With Clean Energy',
      'Complete Solar Solutions',
      'Premium Solar Equipment',
      'Our Environmental Impact',
      'Flexible Payment Options',
      'How It Works',
      'What Our Customers Say',
      'Ready to Go Solar?',
      'Frequently Asked Questions',
      'Get Your Free Quote',
    ]) {
      expect(screen.getByRole('heading', { name: new RegExp(heading, 'i') })).toBeInTheDocument()
    }
  })

  it('provides a skip-to-content link as the first focusable element', () => {
    render(<Page />)
    const skip = screen.getByRole('link', { name: 'Skip to main content' })
    expect(skip).toHaveAttribute('href', '#main')
    expect(skip.className).toContain('sr-only')
  })

  it('renders the main sections with the reference anchor ids', () => {
    const { container } = render(<Page />)
    const sections = Array.from(container.querySelectorAll('main section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      null,
      'services',
      'products',
      null,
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
    expect(window.localStorage.getItem('helios-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
