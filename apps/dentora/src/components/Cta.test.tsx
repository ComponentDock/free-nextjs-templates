import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Cta } from './Cta'

describe('Cta', () => {
  it('renders the emergency heading, blurb, and the two links', () => {
    render(<Cta />)

    expect(screen.getByRole('heading', { level: 2, name: /Dental Emergency/ })).toBeInTheDocument()
    expect(screen.getByText(/Same-day emergency appointments available/)).toBeInTheDocument()

    expect(screen.getByRole('link', { name: /Call Now/ })).toHaveAttribute('href', 'tel:5552345678')
    expect(screen.getByRole('link', { name: /Book Online/ })).toHaveAttribute('href', '#contact')
  })
})
