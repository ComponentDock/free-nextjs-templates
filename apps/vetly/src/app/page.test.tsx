import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections and landmarks with the right content', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toContain(
      'Saving Animals Changing Live',
    )
    expect(within(main).getByText('The Kind of Care Your Pets Deserve')).toBeInTheDocument()
    expect(within(main).getByRole('heading', { level: 2, name: 'Our Pet Care Services' })).toBeInTheDocument()
    expect(within(main).getByText('Play the video to see more')).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: /Animals has come to mean so much/ }),
    ).toBeInTheDocument()
    expect(within(main).getByText('For Emergency care Just Call Us')).toBeInTheDocument()
    expect(within(main).getByText('We looking for helping hand')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
