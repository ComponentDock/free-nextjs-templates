import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Results } from './Results'

describe('Results', () => {
  it('renders the heading and the two before/after treatment pairs', () => {
    render(<Results />)

    expect(screen.getByText('Results')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'See the Difference' }),
    ).toBeInTheDocument()

    expect(screen.getByText('Teeth Whitening')).toBeInTheDocument()
    expect(screen.getByText('Cosmetic Veneers')).toBeInTheDocument()

    // Each treatment shows exactly one "Before" and one "After" label.
    expect(screen.getAllByText('Before')).toHaveLength(2)
    expect(screen.getAllByText('After')).toHaveLength(2)

    const images = screen.getAllByRole('img')
    expect(images.map((img) => img.getAttribute('src'))).toEqual([
      'https://picsum.photos/seed/dentora-5/800/600',
      'https://picsum.photos/seed/dentora-6/800/600',
      'https://picsum.photos/seed/dentora-7/800/600',
      'https://picsum.photos/seed/dentora-8/800/600',
    ])
  })
})
