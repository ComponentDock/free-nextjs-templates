import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Projects } from './Projects'

describe('Projects', () => {
  it('shows the projects heading and caption', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', { name: /Alex Complex for esidence/ })).toBeInTheDocument()
  })

  it('renders four project images with captions that link to the contact anchor', () => {
    render(<Projects />)
    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(4)
    const captions = screen.getAllByRole('heading', { name: /Alex Complex for residence/ })
    expect(captions).toHaveLength(4)
    const links = screen.getAllByRole('link', { name: /Alex Complex for residence/ })
    expect(links).toHaveLength(4)
    for (const link of links) {
      expect(link).toHaveAttribute('href', '#contact')
    }
  })
})
