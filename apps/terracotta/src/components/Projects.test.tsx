import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Projects } from './Projects'

describe('Projects', () => {
  it('renders the section heading and project cards with captions', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', { name: /our project/i })).toBeInTheDocument()
    const imgs = screen.getAllByRole('img')
    expect(imgs).toHaveLength(6)
    expect(screen.getByRole('heading', { name: /City Villa/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Lake House/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Skyline Tower/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Garden Court/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Loft Studio/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Urban Terrace/i })).toBeInTheDocument()
    expect(screen.getAllByText(/John Doe/i)).toHaveLength(6)
    expect(screen.getByRole('link', { name: /view all projects/i })).toHaveAttribute(
      'href',
      '#blog',
    )
    expect(imgs[0]).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/terracotta-project-1/700/520',
    )
  })
})
