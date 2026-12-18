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
    expect(heading.textContent).toMatch(/Learn Without/)
    expect(heading.textContent).toContain('Limits')
  })

  it('renders all section headings in order', () => {
    render(<Page />)

    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)

    expect(headings).toEqual([
      'Browse by category',
      'Courses for every skill level',
      'The Best Platform to Learn New Skills',
      'Learn From the Best',
      'What Our Students Say',
      'Choose Your Learning Path',
      'Ready to Start Learning?',
    ])
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home',
      'categories',
      'courses',
      'why-us',
      'instructors',
      'testimonials',
      'pricing',
      null,
    ])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('coursely-dark')).toBe('0')
  })

  it('renders seeded course, instructor and testimonial images', () => {
    render(<Page />)

    const seeds = Array.from(document.querySelectorAll<HTMLImageElement>('img[src*="picsum"]')).map(
      (img) => img.getAttribute('src'),
    )
    expect(seeds.some((src) => src?.includes('coursely-1'))).toBe(true)
    expect(seeds.some((src) => src?.includes('coursely-teacher-1'))).toBe(true)
    expect(seeds.some((src) => src?.includes('coursely-student-1'))).toBe(true)
    expect(seeds.some((src) => src?.includes('coursely-instructor-1'))).toBe(true)
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: /Component Dock/ })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
