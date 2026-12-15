import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Projects } from './Projects'

describe('Projects', () => {
  it('renders the section heading', () => {
    render(<Projects />)
    expect(
      screen.getByRole('heading', { name: /Here are some of Our Latest Works/i }),
    ).toBeInTheDocument()
  })

  it('renders three project cards with images, titles, and view-details links', () => {
    render(<Projects />)
    expect(screen.getAllByRole('img')).toHaveLength(3)
    expect(screen.getAllByRole('link', { name: /View Details/i })).toHaveLength(3)
    expect(
      screen.getByRole('img', { name: /Smart Kitchen Setup with Vintage Style/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/An open-plan loft/i)).toBeInTheDocument()
  })
})
