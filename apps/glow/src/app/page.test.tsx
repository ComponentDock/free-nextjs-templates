import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, error section, and footer with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toBe('404')
    expect(within(main).getByText(/might have been removed/i)).toBeInTheDocument()
    expect(within(main).getByRole('link', { name: 'home page' })).toHaveAttribute('href', '/')

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
