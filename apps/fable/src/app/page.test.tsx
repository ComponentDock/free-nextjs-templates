import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import {
  aboutSectionLabel,
  blogSectionLabel,
  counterSectionLabel,
  heroSectionLabel,
  recentLabel,
  skipLabel,
  subscribeSectionLabel,
} from '../data'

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

  it('orders the sections hero, recent, blog, about, counter, subscribe, with the footer last', () => {
    const { container } = render(<Page />)
    const main = container.querySelector('main')
    expect(main).not.toBeNull()

    const labels = Array.from(main!.querySelectorAll('section')).map((node) =>
      node.getAttribute('aria-label'),
    )
    expect(labels).toEqual([
      heroSectionLabel,
      recentLabel,
      blogSectionLabel,
      aboutSectionLabel,
      counterSectionLabel,
      subscribeSectionLabel,
    ])

    const banner = screen.getByRole('banner')
    const footer = screen.getByRole('contentinfo')
    expect(banner.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)
    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
    expect(shell).toHaveClass('text-ink')
  })
})
