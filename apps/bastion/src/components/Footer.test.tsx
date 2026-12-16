import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Footer } from './Footer'

describe('Footer', () => {
  it('shows contact info, quick links, and the copyright line', () => {
    render(<Footer />)
    expect(screen.getByRole('heading', { name: 'Contact Us' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Quick Links' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /hello@bastion\.studio/ })).toHaveAttribute(
      'href',
      'mailto:hello@bastion.studio',
    )
    const quick = screen.getByRole('navigation', { name: 'Quick links' })
    for (const link of ['Home', 'About', 'Services', 'Portfolio', 'Pricing', 'Contact']) {
      expect(quick.querySelector(`a[href="#${link.toLowerCase()}"]`)).not.toBeNull()
    }
    expect(
      screen.getByText(`© ${new Date().getFullYear()} Bastion. All rights reserved.`),
    ).toBeInTheDocument()
    expect(screen.getByText('More templates at')).toBeInTheDocument()
  })

  it('renders the social links', () => {
    render(<Footer />)
    for (const label of ['X', 'Facebook', 'LinkedIn', 'Instagram']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
  })

  it('links the brand back to the top of the page and credits Component Dock', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /Bastion/ })).toHaveAttribute('href', '#home')
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
