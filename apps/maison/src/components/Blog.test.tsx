import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Blog } from './Blog'

describe('Blog', () => {
  it('renders the section heading', () => {
    render(<Blog />)
    expect(
      screen.getByRole('heading', { name: /A Glimpse from Our Latest Blog/i }),
    ).toBeInTheDocument()
  })

  it('renders three blog cards with meta, titles, and blurbs', () => {
    render(<Blog />)
    expect(screen.getAllByRole('img')).toHaveLength(3)
    expect(screen.getAllByText(/121 Likes/i)).toHaveLength(3)
    expect(screen.getAllByText(/05 Comments/i)).toHaveLength(3)
    expect(screen.getByText(/Kitchen of the Future/i)).toBeInTheDocument()
    expect(screen.getAllByText(/Maison Studio on 29th Oct, 2018/i)).toHaveLength(3)
  })
})
