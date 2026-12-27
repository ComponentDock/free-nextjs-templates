import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { bannerHeading, miningNewsTitle, popularPostsTitle, recentNewsTitle } from '../data'

describe('Page', () => {
  it('composes every section on a single page with the landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    for (const title of [recentNewsTitle, miningNewsTitle, popularPostsTitle]) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { name: bannerHeading })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /download for free/i })).toBeInTheDocument()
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
