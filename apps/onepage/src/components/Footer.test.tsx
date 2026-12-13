import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders link columns, social links, and a copyright line', () => {
    render(<Footer />)

    expect(screen.getByRole('navigation', { name: 'Product' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Company' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Support' })).toBeInTheDocument()
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'X' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
  })

  it('carries the contact anchor id and credits Component Dock', () => {
    const { container } = render(<Footer />)

    expect(container.querySelector('footer')).toHaveAttribute('id', 'contact')

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
