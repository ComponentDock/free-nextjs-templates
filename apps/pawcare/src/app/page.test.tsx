import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections in order with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toBe('We Care Your Pets')
    expect(within(main).getByText('Services for every dog')).toBeInTheDocument()
    expect(within(main).getByText('We care your pet')).toBeInTheDocument()
    expect(within(main).getByText('Jhon Walker')).toBeInTheDocument()
    expect(within(main).getByText('Our Team')).toBeInTheDocument()
    expect(within(main).getByText('Why go with Pawcare?')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
