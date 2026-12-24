import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the five sections in reference order with header and footer landmarks', () => {
    const { container } = render(<Page />)

    const ids = Array.from(container.querySelectorAll('section')).map((section) => section.id)
    expect(ids).toEqual(['home', 'collections', 'popular', 'most-rated', 'new-shoes'])
    expect(container.querySelector('header')).toBeInTheDocument()
    expect(container.querySelector('footer')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders both hero headlines and one footer attribution', () => {
    render(<Page />)

    const headlines = screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)
    expect(headlines).toEqual(['Arrivals Sales', 'New Shoes'])
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
