import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the tag, headline, learn more button, and hero image', () => {
    render(<Hero />)
    expect(screen.getByText(/architecture \+ design/i)).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: /Terracotta latest project/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /learn more/i })).toHaveAttribute('href', '#project')
    expect(screen.getByRole('img', { name: /modern building facade/i })).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/terracotta-hero/1600/900',
    )
  })
})
