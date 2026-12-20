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
      screen.getByRole('heading', { level: 1, name: /Welcome To Motorly Garage/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /What We Do\?/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /20 Years Of Experience/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Our Products/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /About Our Statistics/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Latest News/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Booking Repair/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2')).map((h) => h.textContent)
    expect(headings).toEqual([
      expect.stringMatching(/Welcome To Motorly Garage/i),
      expect.stringMatching(/What We Do\?/i),
      expect.stringMatching(/20 Years Of Experience/i),
      expect.stringMatching(/Our Products/i),
      expect.stringMatching(/About Our Statistics/i),
      expect.stringMatching(/Latest News/i),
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
