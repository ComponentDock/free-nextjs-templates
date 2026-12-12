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
      within(main).getByRole('heading', { level: 1, name: 'Promote your app with Velocity' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 3, name: 'Manage team in One Place' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Get started in three simple steps' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 3, name: 'Features that give you real feel' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Review from our regular users' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Unlock full Power' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', {
        level: 2,
        name: 'Get start from now and increase productivity',
      }),
    ).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
