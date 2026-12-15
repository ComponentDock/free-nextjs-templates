import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Blog } from './Blog'

describe('Blog', () => {
  it('renders the section heading and three post cards', () => {
    render(<Blog />)
    expect(screen.getByRole('heading', { name: /Our Blog Posts/i })).toBeInTheDocument()
    const titles = screen.getAllByRole('heading', { level: 3 })
    expect(titles).toHaveLength(3)
    for (const title of titles) {
      expect(title).toHaveTextContent('Architecture is ready to take the world to the next level')
    }
    expect(screen.getAllByText('May 02 2019')).toHaveLength(3)
  })

  it('renders one seeded cover image per post', () => {
    render(<Blog />)
    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(3)
    expect(images[0]).toHaveAttribute('src', 'https://picsum.photos/seed/mint-blog-1/700/420')
    expect(images[2]).toHaveAttribute('src', 'https://picsum.photos/seed/mint-blog-3/700/420')
  })
})
