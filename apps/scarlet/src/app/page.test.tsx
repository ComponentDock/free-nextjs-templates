import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, error section, and footer with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toMatch(/404/)
    expect(within(main).getByRole('heading', { level: 2 }).textContent).toMatch(/we are sorry/i)
    expect(within(main).getByRole('img', { name: /background/i })).toBeInTheDocument()
    expect(within(main).getByRole('link', { name: 'Go Home' })).toHaveAttribute('href', '/')

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
