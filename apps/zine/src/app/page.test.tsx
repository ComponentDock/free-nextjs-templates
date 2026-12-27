import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { brandName, heroTitle, loadMoreLabel, posts } from '../data'

describe('Page', () => {
  it('composes all sections and exposes the landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    // Navbar brand.
    expect(screen.getByRole('link', { name: brandName })).toBeInTheDocument()
    // Hero slider.
    expect(within(main).getByRole('heading', { level: 2, name: heroTitle })).toBeInTheDocument()
    // Blog post rows (h3).
    for (const post of posts) {
      expect(within(main).getByRole('heading', { level: 3, name: post.title })).toBeInTheDocument()
    }
    // Load more button.
    expect(within(main).getByRole('link', { name: loadMoreLabel })).toBeInTheDocument()
  })

  it('carries the dark charcoal page shell and the pt-28 list wrapper', () => {
    render(<Page />)
    const shell = screen.getByRole('banner').parentElement!
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-charcoal')
    const wrapper = screen.getByRole('main').firstElementChild!.nextElementSibling!
    expect(wrapper).toHaveClass('pt-28')
    expect(wrapper.querySelector('section[aria-label="Blog posts"]')).not.toBeNull()
  })
})
