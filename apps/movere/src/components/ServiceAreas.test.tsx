import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ServiceAreas } from './ServiceAreas'

describe('ServiceAreas', () => {
  it('renders the heading and both area lists', () => {
    render(<ServiceAreas />)

    expect(screen.getByRole('heading', { name: 'We Move You Anywhere' })).toBeInTheDocument()

    const localCard = screen.getByRole('heading', { name: /Local Moves/ }).closest('div')!
    expect(within(localCard as HTMLElement).getByText('Chicago Metro')).toBeInTheDocument()
    expect(within(localCard as HTMLElement).getByText('Milwaukee')).toBeInTheDocument()
    expect(within(localCard as HTMLElement).getByText('St. Louis')).toBeInTheDocument()
    expect(within(localCard as HTMLElement).getAllByText(/drive/).length).toBeGreaterThanOrEqual(3)

    const longCard = screen.getByRole('heading', { name: /Long Distance/ }).closest('div')!
    expect(within(longCard as HTMLElement).getByText('Chicago → New York')).toBeInTheDocument()
    expect(within(longCard as HTMLElement).getByText('Chicago → Los Angeles')).toBeInTheDocument()
    expect(within(longCard as HTMLElement).getByText('~2,015 mi')).toBeInTheDocument()
    expect(within(longCard as HTMLElement).getByText('~1,380 mi')).toBeInTheDocument()
  })
})
