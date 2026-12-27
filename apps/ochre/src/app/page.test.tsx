import { afterEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Page from './page'
import { bannerPosts, brandName, menuOpenLabel, posts, socialTiles, toggleDarkLabel } from '../data'

describe('Page', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark')
    window.localStorage.clear()
  })

  it('composes all sections and exposes the landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('link', { name: brandName })).toBeInTheDocument()
    for (const post of bannerPosts) {
      expect(within(main).getByRole('heading', { level: 2, name: post.title })).toBeInTheDocument()
    }
    for (const post of posts) {
      expect(within(main).getByRole('heading', { level: 3, name: post.title })).toBeInTheDocument()
    }
    expect(within(main).getByRole('link', { name: 'Load More' })).toBeInTheDocument()
    expect(within(main).getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()
    expect(within(main).getByRole('region', { name: 'Instagram' })).toBeInTheDocument()
    expect(within(main).getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument()
    for (let i = 0; i < socialTiles.length; i += 1) {
      expect(
        within(main).getByRole('link', { name: `Instagram tile ${i + 1}` }),
      ).toBeInTheDocument()
    }
  })

  it('carries the white page shell', () => {
    render(<Page />)

    const shell = screen.getByRole('banner').parentElement!
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
    expect(shell).toHaveClass('text-body')
  })

  it('toggles dark mode from the navbar', async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(screen.getByRole('button', { name: toggleDarkLabel }))
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem('ochre-theme')).toBe('dark')
  })

  it('opens the mobile menu from the navbar and closes it on a link', async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    const mobile = screen.getByRole('navigation', { name: 'Mobile' })
    expect(within(mobile).getByRole('link', { name: 'Archive' })).toBeInTheDocument()

    await user.click(within(mobile).getByRole('link', { name: 'Archive' }))
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument()
  })
})
