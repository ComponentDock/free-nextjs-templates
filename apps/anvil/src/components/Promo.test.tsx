import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Promo } from './Promo'

describe('Promo', () => {
  it('renders the quotation invitation and contact button', () => {
    render(<Promo />)
    expect(screen.getByText(/Contact us for quotations/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Get In Touch/i })).toHaveAttribute('href', '#contact')
  })
})
