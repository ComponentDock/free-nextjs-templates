import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, beforeEach } from 'vitest'
import Page from './page'

describe('Page', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('composes the navbar in the banner, every section in main, and the footer in contentinfo', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /quill/i })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /Latest News from all categories/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /Hot topics from Travel Section/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /Fashion News This Week/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /About Quill Team/i })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
