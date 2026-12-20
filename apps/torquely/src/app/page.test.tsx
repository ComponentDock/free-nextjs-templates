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
      screen.getByRole('heading', { level: 1, name: /Make your car last longer/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Are you ready\?/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Our car services/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /45 years serving customer car/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Free Consultation/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Happy Clients & Feedbacks/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Latest news from our blog/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^Pricing$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Done Projects/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2')).map((h) => h.textContent)
    expect(headings).toEqual([
      expect.stringMatching(/Make your car last longer/i),
      expect.stringMatching(/Are you ready\?/i),
      expect.stringMatching(/Our car services/i),
      expect.stringMatching(/45 years serving customer car/i),
      expect.stringMatching(/Free Consultation/i),
      expect.stringMatching(/Happy Clients & Feedbacks/i),
      expect.stringMatching(/Latest news from our blog/i),
      expect.stringMatching(/^Pricing$/i),
      expect.stringMatching(/Done Projects/i),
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
