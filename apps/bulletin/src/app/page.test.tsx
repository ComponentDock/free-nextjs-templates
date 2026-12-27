import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { newsTitle, tickerLabel, videoTitle } from '../data'

describe('Page', () => {
  it('composes every section on a single page with the landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: newsTitle })).toBeInTheDocument()
    // The featured video title is the level-2 heading (hero titles are h3).
    expect(screen.getByRole('heading', { level: 2, name: videoTitle })).toBeInTheDocument()
    expect(screen.getByText(tickerLabel)).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: /Traffic Problems in Time Square/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /Subscribe to our newsletter/i }),
    ).toBeInTheDocument()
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
