import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections, and footer in their landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: /the center of attention/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Professional makeup' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /what clients say/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Latest projects' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Makeup artist tips' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Beauty products' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /20% discount/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual([
      'home',
      'about',
      'services',
      '',
      'blog',
      'shop',
      'contact',
    ])
  })
})
