import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { navLinks } from '../data'

describe('Page', () => {
  it('composes the banner, main and footer landmarks', () => {
    const { container } = render(<Page />)

    const banner = container.querySelector('header')!
    expect(banner).toBeInTheDocument()
    expect(banner.className).toContain('sticky')
    expect(within(banner).getByRole('link', { name: 'Newswire' })).toBeInTheDocument()
    expect(within(banner).getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    for (const link of navLinks) {
      expect(within(banner).getAllByRole('link', { name: link }).length).toBeGreaterThan(0)
    }

    const main = container.querySelector('main')!
    expect(main).toBeInTheDocument()
    for (const heading of [
      "Editor's Pick",
      'Trending',
      'Politics',
      'Business',
      'Recent News',
      'Popular Posts',
      'Newsletter Subscribe',
    ]) {
      expect(within(main).getByRole('heading', { name: heading })).toBeInTheDocument()
    }
    expect(within(main).getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()

    const footer = container.querySelector('footer')!
    expect(footer).toBeInTheDocument()
    expect(within(footer).getByText(/Copyright ©/)).toBeInTheDocument()
  })

  it('places sections inside main and the footer in the contentinfo landmark', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(main.querySelector('section')).not.toBeNull()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)

    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
    expect(shell).toHaveClass('text-body')
  })
})
