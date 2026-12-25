import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar in the banner, banner and blog grid in main, footer in contentinfo', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toContainElement(screen.getByRole('img', { name: 'Decorative banner' }))
    expect(screen.getByRole('link', { name: 'Load More' })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
