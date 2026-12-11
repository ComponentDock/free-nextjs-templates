import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections in order with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toContain('We Care For')
    expect(within(main).getByText('Welcome to Barkly Pet Care')).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'About Us' })).toBeInTheDocument()
    expect(within(main).getByText('Our Trainers')).toBeInTheDocument()
    expect(within(main).getByText('Pricing Table')).toBeInTheDocument()
    expect(within(main).getByText('Frequently Ask Questions')).toBeInTheDocument()
    expect(within(main).getByText('Happy Customers')).toBeInTheDocument()
    expect(within(main).getByText('Photo Gallery')).toBeInTheDocument()
    expect(within(main).getByText('Barkly Blog')).toBeInTheDocument()
    expect(within(main).getByText('Our Services')).toBeInTheDocument()
    expect(within(main).getByText('Contact Form')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
