import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { metadata } from './layout'
import { siteName } from '../data'

describe('Page', () => {
  it('sets the document title via the layout metadata', () => {
    expect(metadata.title).toBe('Marlowe — Blog Template')
  })

  it('composes all sections in landmarks', async () => {
    const user = userEvent.setup()
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /hot posts/i })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /Recent Posts/i })).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /Instagram/i })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /open search/i }))
    expect(screen.getByRole('searchbox', { name: /search/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /close search/i }))
    expect(screen.queryByRole('searchbox', { name: /search/i })).not.toBeInTheDocument()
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
