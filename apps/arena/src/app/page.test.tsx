import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('composes navbar, sections and footer in the expected landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders every section of the page', () => {
    render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /live stareams/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Latest War Fight/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /All Fighter/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Upcoming Fighter/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Pricing plans/i })).toBeInTheDocument()
  })
})
