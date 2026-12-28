import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { instagramSectionLabel, postsLabel, skipLabel, sliderLabel } from '../data'

describe('Page', () => {
  it('renders a skip link pointing to main content', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: skipLabel })).toHaveAttribute('href', '#main')
  })

  it('lays out the banner, main, and footer landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('orders the sections Featured posts, Blog posts, Instagram feed, with the footer last', () => {
    const { container } = render(<Page />)
    const main = container.querySelector('main')
    expect(main).not.toBeNull()

    const labels = Array.from(main!.querySelectorAll('section')).map((node) =>
      node.getAttribute('aria-label'),
    )
    expect(labels).toEqual([sliderLabel, postsLabel, instagramSectionLabel])

    const banner = screen.getByRole('banner')
    const footer = screen.getByRole('contentinfo')
    expect(banner.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('renders the whitesmoke shell with the app typography', () => {
    const { container } = render(<Page />)
    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-page')
    expect(shell).toHaveClass('font-sans')
    expect(shell).toHaveClass('text-muted')
  })
})
