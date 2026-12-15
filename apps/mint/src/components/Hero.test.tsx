import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the headline and Get Started button', () => {
    render(<Hero />)
    expect(
      screen.getByRole('heading', { level: 1, name: /Experience Interior Design/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Get Started/i })).toHaveAttribute('href', '#service')
  })

  it('renders a seeded backdrop image with descriptive alt text', () => {
    render(<Hero />)
    const image = screen.getByRole('img', { name: /Bright living room with teal accents/i })
    expect(image).toHaveAttribute('src', 'https://picsum.photos/seed/mint-hero/1600/900')
  })
})
