import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Experience } from './Experience'

describe('Experience', () => {
  it('shows the band heading and blurb', () => {
    render(<Experience />)

    expect(
      screen.getByRole('heading', { name: 'Built on Half a Century of Craft' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/flexible, convenient and reusable layouts/i)).toBeInTheDocument()
  })

  it('shows the About Us button linking to the about section', () => {
    render(<Experience />)

    const button = screen.getByRole('link', { name: 'About Us' })
    expect(button).toHaveAttribute('href', '#about')
  })
})
