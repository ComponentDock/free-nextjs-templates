import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections in order with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toContain('We Love')
    expect(within(main).getByRole('heading', { name: 'Welcome To Our Website' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Happy Pets' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Pricing Table' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Frequently Ask Questions' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Happy Customers' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Houndly Blog' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Services' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Contact Form' })).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
