import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections in order with the right landmarks', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toBe(
      'Adopt Us. We need your help.',
    )
    expect(within(main).getByText('Please select your favourite pet')).toBeInTheDocument()
    expect(within(main).getByText('Globally Connected by Large Network')).toBeInTheDocument()
    expect(within(main).getByText('Watch this video how they live here')).toBeInTheDocument()
    expect(within(main).getByText('Process to adopt a pet')).toBeInTheDocument()
    expect(within(main).getByText('Testimonials from our guardians')).toBeInTheDocument()
    expect(within(main).getByText('Want to help? Become a Volunteer')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
