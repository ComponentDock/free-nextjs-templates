import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders the booking form inside the main landmark', () => {
    const { container } = render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#booking') as HTMLElement
    expect(section).not.toBeNull()
    expect(within(main).getByRole('button', { name: 'Book Now' })).toBeInTheDocument()

    const form = container.querySelector('form') as HTMLFormElement
    expect(form).not.toBeNull()
    expect(section.contains(form)).toBe(true)
  })

  it('renders the Component Dock credit band', () => {
    render(<Page />)

    const footer = screen.getByRole('contentinfo')
    const link = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
