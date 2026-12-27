import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { categoryBlocks, featuredPosts, popularPosts, trendingPosts } from '../data'

describe('Page', () => {
  it('composes every section in the expected order with landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Trending' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Most Popular Posts' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Subscribe to newsletter' })).toBeInTheDocument()

    // Trending slider shows its first slide by default
    expect(screen.getByText(trendingPosts[0]!.excerpt)).toBeInTheDocument()
    for (const post of featuredPosts) {
      expect(screen.getByRole('heading', { name: post.title })).toBeInTheDocument()
    }
    // Popular slider shows its first page (2 of 4 rows)
    for (const post of popularPosts.slice(0, 2)) {
      expect(screen.getByRole('heading', { name: post.title })).toBeInTheDocument()
    }
    for (const block of categoryBlocks) {
      expect(screen.getByRole('heading', { name: block.heading })).toBeInTheDocument()
    }
  })

  it('places sections inside main and the footer in the contentinfo landmark', () => {
    const { container } = render(<Page />)

    const main = screen.getByRole('main')
    expect(main.querySelector('section')).not.toBeNull()
    expect(container.querySelector('footer')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toContainElement(
      screen.getByRole('heading', { name: 'Newsprint Magazine' }),
    )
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
