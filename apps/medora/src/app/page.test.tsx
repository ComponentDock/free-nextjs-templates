import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the utility bar, header, sections, and footer in their landmarks', () => {
    render(<Page />)

    // Utility bar (plain div, not a landmark) — asserted by content.
    expect(screen.getByText(/emergency line/i)).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    // Header + footer wordmarks (two "Medora" links).
    expect(screen.getAllByRole('link', { name: 'Medora' })).toHaveLength(2)
    expect(screen.getAllByRole('link', { name: 'Departments' })).toHaveLength(2)

    // Hero
    expect(screen.getByRole('heading', { level: 1, name: /quality care/i })).toBeInTheDocument()
    // Feature bar
    expect(
      screen.getByRole('link', { name: /find a doctor\s*our staff by department/i }),
    ).toBeInTheDocument()
    // Welcome
    expect(
      screen.getByRole('heading', { level: 2, name: 'Welcome to Medora Clinic' }),
    ).toBeInTheDocument()
    // Departments
    expect(screen.getByRole('heading', { level: 2, name: 'Our Departments' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Cardiology' })).toBeInTheDocument()
    // Doctors
    expect(screen.getByRole('heading', { level: 2, name: 'Meet Our Doctors' })).toBeInTheDocument()
    // Facilities
    expect(
      screen.getByRole('heading', { level: 2, name: 'Modern Medical Facilities' }),
    ).toBeInTheDocument()
    // Appointment
    expect(
      screen.getByRole('heading', { level: 2, name: 'Request an Appointment' }),
    ).toBeInTheDocument()
    // Footer
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual([
      'home',
      '',
      'about',
      'departments',
      'doctors',
      'facilities',
      'appointment',
    ])
  })
})
