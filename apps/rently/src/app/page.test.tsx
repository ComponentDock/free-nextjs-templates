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
      screen.getByRole('heading', { level: 1, name: /Fast & Easy Way To Rent A Car/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Make your trip/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Feeatured Vehicles/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Welcome to Rently/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Our Latest Services/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Do You Want To Earn With Us\? So Don't Be Late\./i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Happy Clients/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Recent Blog/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2')).map((h) => h.textContent)
    expect(headings).toEqual([
      expect.stringMatching(/Fast & Easy Way To Rent A Car/i),
      expect.stringMatching(/Make your trip/i),
      expect.stringMatching(/Feeatured Vehicles/i),
      expect.stringMatching(/Welcome to Rently/i),
      expect.stringMatching(/Our Latest Services/i),
      expect.stringMatching(/Do You Want To Earn With Us\? So Don't Be Late\./i),
      expect.stringMatching(/Happy Clients/i),
      expect.stringMatching(/Recent Blog/i),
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
