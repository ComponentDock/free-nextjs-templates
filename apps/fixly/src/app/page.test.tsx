import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes every section in the main landmark', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Looking for the Right Vehicle Repair Service/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Contact Details/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Why Choose Us/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Schedule Your Appointment Today/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        name: /This is our some of the many auto repair services we offer/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Get Car Repair In Easy Steps/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Technical Statistics/i })).toBeInTheDocument()
    // "Expert Mechanics" appears twice: the Why Choose Us card and the section heading.
    expect(screen.getAllByRole('heading', { name: /Expert Mechanics/i })).toHaveLength(2)
    expect(screen.getByRole('heading', { name: /Happy Customers/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Recent From Blog/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2')).map((h) => h.textContent)
    expect(headings).toEqual([
      expect.stringMatching(/Looking for the Right Vehicle Repair Service/i),
      expect.stringMatching(/Contact Details/i),
      expect.stringMatching(/Your Trusted Auto Repair/i),
      expect.stringMatching(/Why Choose Us/i),
      expect.stringMatching(/Schedule Your Appointment Today/i),
      expect.stringMatching(/This is our some of the many auto repair services we offer/i),
      expect.stringMatching(/Get Car Repair In Easy Steps/i),
      expect.stringMatching(/Technical Statistics/i),
      expect.stringMatching(/Expert Mechanics/i),
      expect.stringMatching(/Happy Customers/i),
      expect.stringMatching(/Recent From Blog/i),
    ])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
