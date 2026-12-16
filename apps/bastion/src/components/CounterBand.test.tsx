import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CounterBand } from './CounterBand'

describe('CounterBand', () => {
  it('shows the four stats and the explore CTA', () => {
    render(<CounterBand />)
    for (const label of [
      'Finished Projects',
      'Happy Customers',
      'Working Hours',
      'Cups of Coffee',
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
    expect(screen.getByText('250')).toBeInTheDocument()
    expect(screen.getByText('1,200')).toBeInTheDocument()
    expect(screen.getByText('9,500')).toBeInTheDocument()
    expect(screen.getByText('750')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore Further' })).toHaveAttribute(
      'href',
      '#portfolio',
    )
  })

  it('renders the seeded photo band background', () => {
    const { container } = render(<CounterBand />)
    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      'https://picsum.photos/seed/bastion-5/1920/600',
    )
  })
})
