import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Testimonials } from './Testimonials'

describe('Testimonials', () => {
  it('renders the heading and at least one quote', () => {
    render(<Testimonials />)
    expect(screen.getByRole('heading', { name: /Happy Customers/i })).toBeInTheDocument()
    // Every quote is credited to the same customer name in this design.
    expect(screen.getAllByText(/Roger Scott/i)).toHaveLength(3)
    expect(screen.getAllByText(/behind the word mountains/i)).toHaveLength(3)
  })
})
