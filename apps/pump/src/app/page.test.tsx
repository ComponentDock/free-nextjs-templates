import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections, and footer in their landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('link', { name: /^Pump$/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Fuel Your Body Fitness')

    const headings = screen.getAllByRole('heading', { level: 2 })
    const labels = headings.map((heading) => heading.textContent)
    for (const expected of [
      'What We Do?',
      'Welcome To Our Gym',
      'Our Coaches',
      'Workout Classes',
      'Membership Plans',
      'Successful Stories',
      'Recent Blog',
      'Book a Appointment',
      'Instagram',
    ]) {
      expect(labels).toContain(expected)
    }

    expect(screen.getByText('Happy Customers')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Services' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual([
      'home',
      'program',
      '',
      'about',
      'coaches',
      'schedule',
      '',
      '',
      'blog',
      'contact',
      '',
    ])
  })
})
