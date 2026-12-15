import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders link columns and a copyright line', () => {
    render(<Footer />)
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Top Products/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Company/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Support/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Quick Contact/i })).toBeInTheDocument()
    expect(screen.getByText(/\+00 012 6325 98 6542/)).toBeInTheDocument()
    expect(screen.getByText('hello@componentdock.com')).toBeInTheDocument()
    expect(screen.getByText(/© 2026 Villa\. All rights reserved\./i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('renders social links with accessible labels', () => {
    render(<Footer />)
    for (const label of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
  })
})
