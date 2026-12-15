import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Projects } from './Projects'

describe('Projects', () => {
  it('renders the section heading, copy, and play link', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', { name: /See Our Video/i })).toBeInTheDocument()
    expect(screen.getByText(/Dolores perferendis ipsam animi/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Play the Anvil company video/i })).toHaveAttribute(
      'href',
      '#projects',
    )
  })

  it('renders the video cover and four gallery images with captions', () => {
    render(<Projects />)
    const images = screen.getAllByRole('img')
    // video cover + four gallery images
    expect(images).toHaveLength(5)
    for (const image of images) {
      expect(image).toHaveAttribute('alt')
    }
    expect(screen.getByRole('img', { name: /video cover/i })).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/anvil-video/800/450',
    )
    expect(screen.getByText('Steel plant with cranes at dusk')).toBeInTheDocument()
    expect(screen.getByText('Pipeline crossing a river valley')).toBeInTheDocument()
    expect(screen.getByText('Construction site with scaffolding')).toBeInTheDocument()
    expect(screen.getByText('Turbine hall interior')).toBeInTheDocument()
  })
})
