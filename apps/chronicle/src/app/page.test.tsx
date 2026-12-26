import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { metadata } from './layout'
import { siteName } from '../data'

describe('Page', () => {
  it('sets the document title via the layout metadata', () => {
    expect(metadata.title).toBe('Chronicle — Blog Template')
  })

  it('composes all sections in landmarks', async () => {
    const user = userEvent.setup()
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /featured posts/i })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /today's highlight/i })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'More posts' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Food and Drink' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /open search/i }))
    expect(screen.getByRole('searchbox', { name: /search/i })).toBeInTheDocument()
    await user.type(screen.getByRole('searchbox', { name: /search/i }), 'bread')
    await user.keyboard('{Enter}')
    expect(screen.getByRole('searchbox', { name: /search/i })).toHaveValue('bread')
  })

  it('opens and closes the mobile menu from the burger', async () => {
    const user = userEvent.setup()
    render(<Page />)
    await user.click(screen.getByRole('button', { name: /open menu/i }))
    expect(screen.getByRole('complementary', { name: 'Menu' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Travel' }).length).toBeGreaterThan(0)
    await user.click(screen.getByRole('button', { name: /close menu/i }))
    expect(screen.queryByRole('complementary', { name: 'Menu' })).not.toBeInTheDocument()
  })

  it('renders the wordmark in the banner', () => {
    render(<Page />)
    expect(screen.getAllByRole('link', { name: new RegExp(siteName) }).length).toBeGreaterThan(0)
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
