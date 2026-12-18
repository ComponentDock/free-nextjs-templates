import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes the navbar, all sections, and footer in landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toMatch(/Trusted Legal/)
    expect(heading.textContent).toContain('Excellence')
  })

  it('renders all section headings in order', () => {
    render(<Page />)

    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)

    expect(headings).toEqual([
      'Practice Areas',
      'A Legacy of Legal Excellence',
      'Meet Our Attorneys',
      'What Our Clients Say',
      'Ready to Discuss Your Legal Matter?',
    ])
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual(['home', 'services', 'about', 'attorneys', null, null])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('verdict-dark')).toBe('0')
  })

  it('renders the seeded hero background and attorney portraits', () => {
    render(<Page />)

    const seeds = Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="picsum"]')).map(
      (img) => img.getAttribute('src'),
    )
    expect(seeds.some((src) => src?.includes('verdict-hero'))).toBe(true)
    expect(seeds.some((src) => src?.includes('verdict-1'))).toBe(true)
    expect(seeds.some((src) => src?.includes('verdict-4'))).toBe(true)
    // hero background + four attorney portraits
    expect(seeds).toHaveLength(5)
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
