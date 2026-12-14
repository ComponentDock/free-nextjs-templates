import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the brand, social links, the copyright line, and the credit', () => {
    render(<Footer />)

    expect(screen.getByRole('link', { name: 'Chroma Studio' })).toBeInTheDocument()

    for (const name of ['GitHub', 'X', 'LinkedIn']) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument()
    }

    expect(screen.getByText(/© \d{4} Chroma Studio\. All rights reserved\./)).toBeInTheDocument()

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })

  it('credits Next.js in the blurb', () => {
    render(<Footer />)

    expect(screen.getByText(/crafted with Next\.js and Tailwind CSS/)).toBeInTheDocument()
  })
})
