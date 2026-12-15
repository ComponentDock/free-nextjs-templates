import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Testimonials } from './Testimonials'

describe('Testimonials', () => {
  it('renders the section heading and client quotes', () => {
    render(<Testimonials />)
    expect(
      screen.getByRole('heading', { name: /Testimonial from our Clients/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Mark Alviro Wiens/i)).toBeInTheDocument()
    expect(screen.getByText(/Lina Harrington/i)).toBeInTheDocument()
    expect(screen.getByText(/CEO, Interior Co\./i)).toBeInTheDocument()
    expect(screen.getByText(/Client, Dream Home/i)).toBeInTheDocument()
  })

  it('renders a seeded avatar per quote', () => {
    render(<Testimonials />)
    const avatars = screen.getAllByRole('img')
    expect(avatars).toHaveLength(2)
    expect(avatars[0]).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/foyer-mark-alviro-wiens/64/64',
    )
  })
})
