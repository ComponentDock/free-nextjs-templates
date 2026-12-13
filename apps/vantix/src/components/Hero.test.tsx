import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the headline, blurb, quote call to action, and the preview image', () => {
    render(<Hero />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toMatch(/We provide best IT solution/)

    expect(screen.getByText(/data science and artificial intelligence/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get Free Quote' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Vantix IT solution preview' })).toBeInTheDocument()
  })
})
