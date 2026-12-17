import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Work } from './Work'

describe('Work', () => {
  it('renders the heading, the view-all link, and three project cards', () => {
    render(<Work />)
    expect(screen.getByRole('heading', { name: 'Selected Work' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View All Projects/i })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { name: 'Nova Fintech Rebrand' })).toHaveLength(2)
    expect(screen.getAllByRole('heading', { name: 'Mindful Wellness App' })).toHaveLength(2)
    expect(screen.getAllByRole('heading', { name: 'Urban Eats Platform' })).toHaveLength(2)
  })

  it('shows category tags, descriptions, and seeded images', () => {
    render(<Work />)
    expect(screen.getAllByText('Branding').length).toBe(2)
    expect(screen.getAllByText('Mobile App').length).toBe(2)
    expect(screen.getAllByText('Web Design').length).toBe(2)
    expect(screen.getByText(/Complete brand overhaul/i)).toBeInTheDocument()
    expect(screen.getByText(/meditation and wellness app/i)).toBeInTheDocument()
    expect(screen.getByText(/food delivery platform/i)).toBeInTheDocument()
    const images = screen.getAllByRole('img')
    expect(images.length).toBeGreaterThanOrEqual(3)
    const seeds = images.map((img) => img.getAttribute('src'))
    expect(seeds).toContain('https://picsum.photos/seed/kreativ-1/800/600')
    expect(seeds).toContain('https://picsum.photos/seed/kreativ-2/800/600')
    expect(seeds).toContain('https://picsum.photos/seed/kreativ-3/800/600')
  })

  it('links every project card onto the work section', () => {
    render(<Work />)
    const cards = screen.getAllByRole('link', { name: /Nova Fintech Rebrand/i })
    expect(cards.length).toBeGreaterThanOrEqual(1)
    for (const card of cards) {
      expect(card).toHaveAttribute('href', '#work')
    }
  })
})
