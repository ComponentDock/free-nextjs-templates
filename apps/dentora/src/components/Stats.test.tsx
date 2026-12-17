import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Stats } from './Stats'

describe('Stats', () => {
  it('renders the four labeled clinic statistics', () => {
    render(<Stats />)

    const strip = screen.getByRole('region', { name: 'Clinic statistics' })
    expect(strip).toBeInTheDocument()

    const expected: [string, string][] = [
      ['10,000+', 'Happy Patients'],
      ['15+', 'Years Experience'],
      ['12', 'Expert Dentists'],
      ['99%', 'Satisfaction Rate'],
    ]
    for (const [value, label] of expected) {
      expect(screen.getByText(value)).toBeInTheDocument()
      expect(screen.getByText(label)).toBeInTheDocument()
    }
  })
})
