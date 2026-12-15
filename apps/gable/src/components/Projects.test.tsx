import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Projects } from './Projects'

describe('Projects', () => {
  it('renders the section heading and project cards', () => {
    render(<Projects />)
    expect(screen.getByRole('heading', { name: /Our Projects/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Home Interior Design/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Office Interior Design/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Apartment Design/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Dining Table/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Workspace Design/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Lounge Design/i })).toBeInTheDocument()
  })

  it('renders a View All Projects button', () => {
    render(<Projects />)
    const link = screen.getByRole('link', { name: /View All Projects/i })
    expect(link).toHaveAttribute('href', '#contact')
  })

  it('uses seeded images from the gable family', () => {
    render(<Projects />)
    const sources = Array.from(document.querySelectorAll('img')).map((img) =>
      img.getAttribute('src'),
    )
    expect(sources).toHaveLength(6)
    for (const seed of ['gable-2', 'gable-3', 'gable-4', 'gable-5', 'gable-6', 'gable-7']) {
      expect(sources.some((src) => src?.includes(`seed/${seed}`))).toBe(true)
    }
  })
})
