import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Stats } from './Stats'

describe('Stats', () => {
  it('renders the heading and stat counters', () => {
    render(<Stats />)
    expect(
      screen.getByRole('heading', { name: /Let the number speaks for us/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('7000+')).toBeInTheDocument()
    expect(screen.getByText('90+')).toBeInTheDocument()
    expect(screen.getByText('2900+')).toBeInTheDocument()
    expect(screen.getByText('Highly Especialized Employees')).toBeInTheDocument()
    expect(screen.getByText('Countries World Wide')).toBeInTheDocument()
    expect(screen.getByText('Finished Projects')).toBeInTheDocument()
  })
})
