import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections, and footer in their landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { level: 1, name: /Le Stylist/ })).toBeInTheDocument()

    const headings = screen.getAllByRole('heading', { level: 2 })
    const labels = headings.map((heading) => heading.textContent)
    for (const expected of [
      'Trending',
      'Couture Online Fashion Shop',
      'Our Products',
      'Summer Sale',
      'Testimony',
      'Recent Blog',
      'We want you to express yourself',
      'Subscribe to our Newsletter',
    ]) {
      expect(labels).toContain(expected)
    }

    expect(screen.getByText('Roger Scott')).toBeInTheDocument()
    expect(screen.getByText('10000+')).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual([
      'home',
      'shop',
      'about',
      '',
      '',
      '',
      'blog',
      '',
      '',
      '',
    ])
  })
})
