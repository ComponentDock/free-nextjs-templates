import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Works } from './Works'

describe('Works', () => {
  it('renders the section heading and the four project captions', () => {
    render(<Works />)
    expect(screen.getByRole('heading', { name: /Our Works/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Pool Decor' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Seat Decor' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Intuitive Idea' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Decorations' })).toBeInTheDocument()
  })

  it('renders one seeded image with descriptive alt text per project', () => {
    render(<Works />)
    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(4)
    expect(images[0]).toHaveAttribute('src', 'https://picsum.photos/seed/mint-work-1/800/560')
    expect(images[0]).toHaveAttribute('alt', 'Indoor pool with teal mosaic tiles')
    expect(images[3]).toHaveAttribute('src', 'https://picsum.photos/seed/mint-work-4/800/560')
  })
})
