import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Testimonials } from './Testimonials'

describe('Testimonials', () => {
  it('renders the first quote with its attribution', () => {
    render(<Testimonials />)

    expect(screen.queryByText(/Makerly delivered beyond our expectations/)).not.toBeInTheDocument()
    const figure = screen.getByRole('figure', { name: 'Marvel Maison' })
    expect(figure.textContent).toMatch(/Chief Executive, Amazon/)
    expect(figure.textContent).toMatch(/Lorem ipsum dolor sit amet/)
  })

  it('navigates between quotes with the arrows and dots', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    const firstQuote = screen.getByRole('figure', { name: 'Marvel Maison' })
    expect(firstQuote.textContent).toMatch(/Lorem ipsum dolor sit amet/)

    await user.click(screen.getByRole('button', { name: 'Next testimonial' }))
    expect(screen.getByRole('figure', { name: 'Marvel Maison' }).textContent).toMatch(
      /delivered beyond our expectations/,
    )

    await user.click(screen.getByRole('button', { name: 'Previous testimonial' }))
    expect(screen.getByRole('figure', { name: 'Marvel Maison' }).textContent).toMatch(
      /Lorem ipsum dolor sit amet/,
    )

    await user.click(screen.getByRole('button', { name: 'Go to testimonial 2' }))
    expect(screen.getByRole('figure', { name: 'Marvel Maison' }).textContent).toMatch(
      /delivered beyond our expectations/,
    )
  })

  it('marks the active dot with aria-current', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    const dots = screen.getAllByRole('button', { name: /Go to testimonial \d/ })
    expect(dots).toHaveLength(2)
    expect(dots[0]).toHaveAttribute('aria-current', 'true')
    expect(dots[1]).not.toHaveAttribute('aria-current')

    await user.click(dots[1]!)
    expect(dots[0]).not.toHaveAttribute('aria-current')
    expect(dots[1]).toHaveAttribute('aria-current', 'true')
  })

  it('wraps around from the last quote to the first and back', async () => {
    const user = userEvent.setup()
    render(<Testimonials />)

    await user.click(screen.getByRole('button', { name: 'Next testimonial' }))
    // From the last index the next arrow wraps to 0.
    await user.click(screen.getByRole('button', { name: 'Next testimonial' }))
    expect(screen.getByRole('figure', { name: 'Marvel Maison' }).textContent).toMatch(
      /Lorem ipsum dolor sit amet/,
    )

    // From index 0 the previous arrow wraps to the last quote.
    await user.click(screen.getByRole('button', { name: 'Previous testimonial' }))
    expect(screen.getByRole('figure', { name: 'Marvel Maison' }).textContent).toMatch(
      /delivered beyond our expectations/,
    )
  })
})
