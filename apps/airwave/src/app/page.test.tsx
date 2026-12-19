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
      'Building a $100M Company with No Funding',
      'Recent Episodes',
      'Meet Your Host',
      'Proudly Supported By',
      'What Listeners Say',
      'Never Miss an Episode',
      'Frequently Asked Questions',
      'Let’s Connect',
    ])

    expect(within(main).getByRole('heading', { level: 1 }).textContent).toMatch(
      /Stories That Inspire Action/,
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
      'episodes',
      'about',
      'sponsors',
      null,
      'newsletter',
      'faq',
      'contact',
    ])
  })

  it('starts in dark mode and records the default dark preference', () => {
    render(<Page />)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(window.localStorage.getItem('airwave-dark')).toBe('1')
  })

  it('honors a persisted light preference', () => {
    window.localStorage.setItem('airwave-dark', '0')
    render(<Page />)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('airwave-dark')).toBe('0')
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
