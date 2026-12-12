import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Another cool free template from Component Dock',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Our Achievements' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'Leading brands trust Strive for good' }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('heading', {
        level: 2,
        name: 'Far far away Behind the Word Mountains',
      }),
    ).toHaveLength(3)
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Join over 1M+ people who enjoy using our app',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Fill out the form' })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
