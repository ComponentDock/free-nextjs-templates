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
    expect(heading.textContent).toContain('Push Beyond Your')
    expect(heading.textContent).toContain('Limits')
  })

  it('renders all section headings in order', () => {
    render(<Page />)

    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)

    expect(headings).toEqual([
      'Training Programs for Every Goal',
      "This Week's Classes",
      'Expert Trainers',
      'Choose Your Plan',
      'Real Results, Real People',
      'Frequently Asked Questions',
      'Your Transformation Starts Today',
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
      null,
      'programs',
      'schedule',
      'trainers',
      'pricing',
      null,
      'faq',
      null,
    ])
  })

  it('starts in light mode with no persisted preference', () => {
    render(<Page />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(window.localStorage.getItem('forgefit-dark')).toBe('0')
  })

  it('renders the gym stats and hero photo', () => {
    render(<Page />)

    expect(screen.getByText('5,000+')).toBeInTheDocument()
    expect(screen.getByText('24/7')).toBeInTheDocument()
    const photo = document.querySelector<HTMLImageElement>('img[src*="forgefit-1"]')
    expect(photo).not.toBeNull()
  })
})
