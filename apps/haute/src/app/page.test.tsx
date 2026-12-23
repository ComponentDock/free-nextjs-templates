import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections, and footer in their landmarks', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /haute/i })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: /style is forever/i,
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: /footwear one can rule/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /recent posts/i })).toBeInTheDocument()
    expect(within(main).getAllByRole('link', { name: 'See More' })).toHaveLength(6)

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: /contact/i })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: /useful links/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual(['home', 'brand', 'portfolio', 'blog'])
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
