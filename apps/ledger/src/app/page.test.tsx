import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { metadata } from './layout'

describe('Page', () => {
  it('sets the document title via the layout metadata', () => {
    expect(metadata.title).toBe('Ledger — Blog Template')
    expect(metadata.description).toContain('Ledger')
    expect(metadata.description).toContain('Next.js')
  })

  it('composes the header, sections and footer landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(within(main).getByRole('img', { name: /All said replenish/ })).toBeInTheDocument()
    expect(
      within(main).getAllByRole('heading', { name: /Subdue lesser beast/ }).length,
    ).toBeGreaterThan(0)
    expect(screen.getAllByTestId('border-divider')).toHaveLength(2)
    expect(within(main).getByRole('link', { name: 'LOADING MORE' })).toBeInTheDocument()
    expect(within(main).getByRole('complementary', { name: /sidebar/i })).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
