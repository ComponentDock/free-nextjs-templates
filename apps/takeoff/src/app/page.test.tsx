import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 1, name: 'Perfect Landing Page' }),
    ).toBeInTheDocument()
    for (const name of [
      'Work the way you live',
      'Best Features',
      'Screenshots',
      'Download Takeoff',
      'Pricing Plan',
      'Meet my team',
      'Testimonial',
      'Our Latest Blog',
      'Contact US',
    ]) {
      expect(within(main).getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
