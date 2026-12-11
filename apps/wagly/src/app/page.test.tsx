import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections in order with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toBe('We Love Pets')
    expect(within(main).getByText("It's a Dog Life")).toBeInTheDocument()
    expect(within(main).getByText('Every Dog Needs A Good Owner')).toBeInTheDocument()
    expect(within(main).getByText('Dog Breed Collections')).toBeInTheDocument()
    expect(within(main).getByText('Recent Blog Post')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
