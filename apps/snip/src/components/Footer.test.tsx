import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('shows the site name, useful links, contact details, and social links', () => {
    render(<Footer />)

    expect(screen.getByRole('link', { name: /Snip/ })).toHaveAttribute('href', '#home')
    expect(screen.getByRole('heading', { name: 'Useful Links' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Design & creatives' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Contact us' })).toBeInTheDocument()
    expect(screen.getByText(/Green lane/i)).toBeInTheDocument()
    expect(screen.getByText(/finlone@gmail.com/i)).toBeInTheDocument()
    expect(screen.getByText(/\+10 \(87\) 728 2870/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'X' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
  })

  it('links the footer credit to Component Dock', () => {
    render(<Footer />)

    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
