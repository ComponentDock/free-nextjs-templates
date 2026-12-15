import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the eyebrow, headline, and both call-to-action links', () => {
    render(<Hero />)
    expect(
      screen.getByRole('heading', { level: 1, name: /Specialized Technical Solutions/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Anvil \/ Industrial Solutions/i)).toBeInTheDocument()
    const touch = screen.getByRole('link', { name: /Get In Touch/i })
    expect(touch).toHaveAttribute('href', '#contact')
    const download = screen.getByRole('link', { name: /Download/i })
    expect(download).toHaveAttribute('href', '#projects')
  })

  it('renders a seeded hero image with descriptive alt text', () => {
    render(<Hero />)
    const image = screen.getByRole('img')
    expect(image).toHaveAttribute('src', 'https://picsum.photos/seed/anvil-hero/1600/900')
    expect(image).toHaveAttribute('alt', 'Industrial site with steel structures')
  })
})
