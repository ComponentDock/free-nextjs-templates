import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Testimonials } from './Testimonials'

describe('Testimonials', () => {
  it('renders the heading and three testimonial cards', () => {
    render(<Testimonials />)
    expect(screen.getByRole('heading', { name: 'What Clients Say' })).toBeInTheDocument()
    expect(screen.getByText('David Kim')).toBeInTheDocument()
    expect(screen.getByText('CEO, Nova Financial')).toBeInTheDocument()
    expect(screen.getByText('Lisa Thompson')).toBeInTheDocument()
    expect(screen.getByText('Founder, Mindful Inc.')).toBeInTheDocument()
    expect(screen.getByText('Michael Torres')).toBeInTheDocument()
    expect(screen.getByText('Marketing Director, Urban Eats')).toBeInTheDocument()
  })

  it('renders quotes naming the brand and seeded avatars', () => {
    render(<Testimonials />)
    expect(screen.getByText(/Kreativ transformed our brand completely/i)).toBeInTheDocument()
    expect(screen.getByText(/Working with Kreativ was a game-changer/i)).toBeInTheDocument()
    expect(screen.getByText(/The team at Kreativ exceeded all expectations/i)).toBeInTheDocument()
    const avatars = screen.getAllByRole('img')
    expect(avatars.length).toBeGreaterThanOrEqual(3)
    const seeds = avatars.map((img) => img.getAttribute('src'))
    expect(seeds).toContain('https://picsum.photos/seed/kreativ-avatar-1/100/100')
    expect(seeds).toContain('https://picsum.photos/seed/kreativ-avatar-2/100/100')
    expect(seeds).toContain('https://picsum.photos/seed/kreativ-avatar-3/100/100')
  })
})
