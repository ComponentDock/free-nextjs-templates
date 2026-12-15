import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Grow } from './Grow'

describe('Grow', () => {
  it('renders the heading, checklist, and testimonial', () => {
    render(<Grow />)
    expect(screen.getByRole('heading', { name: /Let's grow together/i })).toBeInTheDocument()
    expect(screen.getAllByText(/Magnam iure fugit recusandae/i).length).toBeGreaterThan(0)
    expect(screen.getByText(/John doe/i)).toBeInTheDocument()
    expect(screen.getByText(/CEO, XYZ Inc/i)).toBeInTheDocument()
  })

  it('renders the checklist items', () => {
    render(<Grow />)
    // The blockquote quotes the same lorem sentences, so the checklist
    // phrases appear more than once on purpose.
    expect(screen.getAllByText(/Officiis laboriosam repudiandae/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/Quis nostrum numquam/i).length).toBeGreaterThan(0)
  })

  it('renders the seeded testimonial avatar with alt text', () => {
    render(<Grow />)
    const avatar = screen.getByRole('img')
    expect(avatar).toHaveAttribute('src', 'https://picsum.photos/seed/anvil-john/64/64')
    expect(avatar).toHaveAttribute('alt', 'Portrait of John Doe')
  })
})
