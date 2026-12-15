import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Blog } from './Blog'

describe('Blog', () => {
  it('renders the section heading and blog posts', () => {
    render(<Blog />)
    expect(
      screen.getByRole('heading', { name: /Ongoing Exhibitions from the scratch/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Creative Outdoor Ads/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Low Cost Advertising/i })).toBeInTheDocument()
  })

  it('renders a cover image and date per post', () => {
    const { container } = render(<Blog />)
    expect(container.querySelectorAll('article')).toHaveLength(2)
    expect(screen.getAllByText(/31st January, 2018/i)).toHaveLength(2)
    expect(screen.getAllByRole('img')).toHaveLength(2)
  })
})
