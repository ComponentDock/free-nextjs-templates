import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Counter } from './Counter'

describe('Counter', () => {
  it('renders the achievements heading and three stats', () => {
    render(<Counter />)

    expect(screen.getByRole('heading', { level: 2, name: /Our achievements/i })).toBeInTheDocument()

    expect(screen.getByText(/Customers are satisfied/i)).toBeInTheDocument()
    expect(screen.getByText(/preset options/i)).toBeInTheDocument()
    expect(screen.getByText(/response time/i)).toBeInTheDocument()

    // The three stat values ship as static text (no counter animation).
    expect(screen.getByText('12,000+')).toBeInTheDocument()
    expect(screen.getByText('60+')).toBeInTheDocument()
    expect(screen.getByText('24/7')).toBeInTheDocument()
  })
})
