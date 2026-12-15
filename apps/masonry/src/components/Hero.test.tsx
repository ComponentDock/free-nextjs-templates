import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the eyebrow, headline, blurb, and get-started button', () => {
    render(<Hero />)
    expect(screen.getByText(/Building for Society/i)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: /Precise Created Only For You/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument()
  })

  it('shows two hero images with descriptive alt text', () => {
    render(<Hero />)
    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(2)
    for (const img of images) {
      expect(img.getAttribute('src')).toContain('picsum.photos/seed/masonry-hero-')
    }
    expect(images[0]!.getAttribute('alt')).toMatch(/architecture/i)
  })
})
