import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the header in the banner, every section in main, footer in contentinfo', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('region', { name: 'Top stories' })).toBeInTheDocument()
    expect(within(main).getByRole('region', { name: 'Featured posts' })).toBeInTheDocument()
    expect(within(main).getByRole('region', { name: 'Recent posts' })).toBeInTheDocument()
    expect(within(main).getByRole('navigation', { name: 'Blog pagination' })).toBeInTheDocument()
    expect(within(main).getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
