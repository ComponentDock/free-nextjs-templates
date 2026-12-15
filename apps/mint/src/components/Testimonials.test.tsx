import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Testimonials } from './Testimonials'

describe('Testimonials', () => {
  it('renders the section heading and the four client quotes', () => {
    render(<Testimonials />)
    expect(screen.getByRole('heading', { name: /Testimonials/i })).toBeInTheDocument()
    expect(screen.getByText(/Cloe Marena/)).toBeInTheDocument()
    expect(screen.getByText(/Nathalie Channie/)).toBeInTheDocument()
    expect(screen.getByText(/Will Turner/)).toBeInTheDocument()
    expect(screen.getByText(/Nicolas Stainer/)).toBeInTheDocument()
    expect(screen.getByText(/Homeowner/)).toBeInTheDocument()
    expect(screen.getByText(/Interior Architect/)).toBeInTheDocument()
    expect(screen.getByText(/Property Developer/)).toBeInTheDocument()
    expect(screen.getByText(/Design Consultant/)).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4)
  })

  it('renders an initial-letter circle per quote', () => {
    const { container } = render(<Testimonials />)
    const initials = container.querySelectorAll('span[aria-hidden="true"]')
    expect(initials).toHaveLength(4)
    expect(initials[0]).toHaveTextContent('C')
    expect(initials[3]).toHaveTextContent('N')
  })
})
