import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Portfolio } from './Portfolio'

describe('Portfolio', () => {
  it('shows the heading and all eight work items', () => {
    render(<Portfolio />)
    expect(screen.getByRole('heading', { name: 'Portfolio' })).toBeInTheDocument()
    expect(screen.getByText('Our work')).toBeInTheDocument()
    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(8)
    expect(screen.getByRole('heading', { name: 'Residence Work 01' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Residence Work 08' })).toBeInTheDocument()
  })

  it('links every work item to the contact anchor with its seeded image', () => {
    render(<Portfolio />)
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(8)
    for (const link of links) {
      expect(link).toHaveAttribute('href', '#contact')
    }
    const first = screen.getByRole('img', { name: 'Residence Work 01' })
    expect(first).toHaveAttribute('src', 'https://picsum.photos/seed/bastion-6/800/600')
  })
})
