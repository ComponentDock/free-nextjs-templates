import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FeaturesSpecs } from './FeaturesSpecs'

describe('FeaturesSpecs', () => {
  it('renders the heading, blurb, and the three supporting spec cards', () => {
    render(<FeaturesSpecs />)

    expect(
      screen.getByRole('heading', { level: 2, name: /Amazing Features That make it Awesome!/ }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Features Specifications/)).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    for (const title of ['Pixel Perfect Design', 'Secure by Default', 'Blazing Fast Load']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }
  })
})
