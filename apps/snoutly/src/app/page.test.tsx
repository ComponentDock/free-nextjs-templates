import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections and landmarks with the right content', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toContain(
      'Give your pet Best Care',
    )
    expect(within(main).getByText('We care your pet As you care')).toBeInTheDocument()
    expect(within(main).getByText('We Provide Best Services')).toBeInTheDocument()
    expect(within(main).getByText('We need your help Adopt Us')).toBeInTheDocument()
    expect(within(main).getByText('What Pet Owners Say')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
