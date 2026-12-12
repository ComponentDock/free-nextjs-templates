import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections and landmarks with the right content', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toContain(
      'The Kind of Care Your Pets Deserve',
    )
    expect(within(main).getByText('Veterinary Service')).toBeInTheDocument()
    expect(within(main).getByText('We Are Best Agency For Your Pets')).toBeInTheDocument()
    expect(within(main).getByText('Our Groomers')).toBeInTheDocument()
    expect(within(main).getByText('happy Customers Says')).toBeInTheDocument()
    expect(within(main).getByText('Affordable Packages')).toBeInTheDocument()
    expect(within(main).getByText('Latest Blog Updates')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
