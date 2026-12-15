import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Testimonials } from './Testimonials'

describe('Testimonials', () => {
  it('renders the section heading', () => {
    render(<Testimonials />)
    expect(screen.getByRole('heading', { level: 2, name: /Testimonials/i })).toBeInTheDocument()
  })

  it('shows an initial quote with an author name', () => {
    render(<Testimonials />)
    expect(screen.getByText(/Falcon Astle/i)).toBeInTheDocument()
    expect(screen.getByRole('blockquote').textContent).toContain('blank cassettes')
    expect(screen.getByText(/Google Android/i)).toBeInTheDocument()
  })

  it('cycles to the next quote when the next button is pressed', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)
    const initial = screen.getByRole('blockquote').textContent
    expect(screen.getByText('1')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /next testimonial/i }))

    expect(screen.getByRole('blockquote').textContent).not.toBe(initial)
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('wraps to the last quote when the previous button is pressed', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    await user.click(screen.getByRole('button', { name: /previous testimonial/i }))

    expect(screen.getByRole('blockquote').textContent).toContain('interiors balance light')
    expect(screen.getByText('3')).toBeInTheDocument()
  })
})
