import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { About } from './About'

describe('About', () => {
  it('renders the heading, description, and learn-more button', () => {
    render(<About />)
    expect(screen.getByRole('heading', { name: /About Us/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /learn more/i })).toBeInTheDocument()
  })

  it('shows an about image', () => {
    render(<About />)
    const img = screen.getByRole('img', { name: /about/i })
    expect(img.getAttribute('src')).toMatch(/picsum\.photos/)
    expect(img.getAttribute('src')).toMatch(/seed\/abode-about/)
  })
})
