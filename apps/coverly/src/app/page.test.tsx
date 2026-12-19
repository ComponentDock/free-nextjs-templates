import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

afterEach(() => {
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes navbar, sections and footer in landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute(
      'href',
      '#main',
    )

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /ShieldGuard home/i })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toHaveAttribute('id', 'main')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Protection You Can Count On/,
    )
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Insurance for Every Need' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'The Smart Choice for Coverage' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Getting Covered is Easy' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'See How Much You Could Save' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'What Our Clients Say' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Common Questions' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Request Your Free Quote' }),
    ).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      null,
      'coverage',
      'why-us',
      'process',
      'calculator',
      'testimonials',
      'faq',
      'contact',
    ])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('coverly-theme')).toBe('light')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
