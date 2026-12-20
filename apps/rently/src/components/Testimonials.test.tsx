import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Testimonials } from './Testimonials'

describe('Testimonials', () => {
  it('renders the heading and three quotes', () => {
    render(<Testimonials />)
    expect(screen.getByRole('heading', { name: /Happy Clients/i })).toBeInTheDocument()
    expect(screen.getAllByText(/Roger Scott/i)).toHaveLength(3)
    expect(screen.getAllByText(/Far far away, behind the word mountains/i).length).toBeGreaterThan(
      0,
    )
    expect(screen.getAllByLabelText('5 out of 5 stars')).toHaveLength(3)
  })

  it('shows one distinct role per card', () => {
    render(<Testimonials />)
    for (const role of ['Marketing Manager', 'Interface Designer', 'UI Designer']) {
      expect(screen.getByText(role)).toBeInTheDocument()
    }
  })
})
