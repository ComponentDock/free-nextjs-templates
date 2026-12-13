import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Features } from './Features'

describe('Features', () => {
  it('renders the heading and the two feature tiles with Learn More links', () => {
    render(<Features />)

    expect(screen.getByText('New Features')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Grow your business fast.' }),
    ).toBeInTheDocument()

    for (const title of ['Engage Teammates', 'Level Up Productivity']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }

    const learnMore = screen.getAllByRole('link', { name: 'Learn More' })
    expect(learnMore).toHaveLength(2)
    for (const link of learnMore) {
      expect(link).toHaveAttribute('href', '#about')
    }
  })
})
