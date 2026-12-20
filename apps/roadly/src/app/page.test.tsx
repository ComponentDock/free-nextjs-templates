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
      screen.getByRole('heading', { level: 1, name: /Now It's easy for you rent a car/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Make your trip/i })).toBeInTheDocument()
    expect(
      screen.getAllByRole('heading', { name: /Choose A Perfect Car/i }).length,
    ).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: /Our Services/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Choose Your Car/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /How it works/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Happy Clients/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Recent Blog/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2')).map((h) => h.textContent)
    expect(headings).toEqual([
      expect.stringMatching(/Now It's easy for you rent a car/i),
      expect.stringMatching(/Make your trip/i),
      expect.stringMatching(/Choose A Perfect Car/i),
      expect.stringMatching(/Our Services/i),
      expect.stringMatching(/Choose Your Car/i),
      expect.stringMatching(/How it works/i),
      expect.stringMatching(/Happy Clients/i),
      expect.stringMatching(/Choose A Perfect Car/i),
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
