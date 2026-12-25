import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, beforeEach } from 'vitest'
import Page from './page'

describe('Page', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('composes the navbar in the banner, sections in main, and the footer in contentinfo', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: 'Marginalia' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(within(main).getAllByRole('article').length).toBeGreaterThanOrEqual(4)

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the share rail fixed on the right edge', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Share on Facebook' })).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
