import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, error section, and footer with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toBe('404')
    expect(within(main).getByRole('heading', { level: 2 }).textContent).toMatch(
      /oops, the page you are looking for can't be found/i,
    )
    expect(within(main).getByRole('search')).toBeInTheDocument()
    expect(within(main).getByRole('link', { name: /return to homepage/i })).toHaveAttribute(
      'href',
      '/',
    )

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
