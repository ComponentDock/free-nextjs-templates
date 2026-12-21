import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Brands } from './Brands'

describe('Brands', () => {
  it('renders the five text marks', () => {
    render(<Brands />)
    for (const brand of ['BELLA', 'VELOUR', 'LUMIÈRE', 'CHIC', 'AURA']) {
      expect(screen.getByText(brand)).toBeInTheDocument()
    }
    expect(screen.getAllByRole('listitem')).toHaveLength(5)
  })
})
