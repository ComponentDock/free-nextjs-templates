import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Blog } from './Blog'

describe('Blog', () => {
  it('renders the heading and three blog posts', () => {
    render(<Blog />)

    expect(screen.getByRole('heading', { level: 2, name: /Recent Blog/i })).toBeInTheDocument()

    const posts = screen.getAllByRole('heading', { level: 3 })
    expect(posts).toHaveLength(3)

    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(3)
  })

  it('carries post metadata and an excerpt on every card', () => {
    render(<Blog />)

    expect(screen.getAllByText(/July 12, 2018/)).toHaveLength(3)
    expect(screen.getAllByText('Admin')).toHaveLength(3)
    expect(screen.getAllByText(/3 Comments/)).toHaveLength(3)
    expect(screen.getAllByText(/almost unorthographic life/)).toHaveLength(3)
  })
})
