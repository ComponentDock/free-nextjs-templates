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
      within(main).getByRole('heading', { level: 1, name: 'The Best App in the Universe' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Latest News from all categories' }),
    ).toBeInTheDocument()
    expect(
      within(main).getAllByRole('heading', {
        level: 2,
        name: 'Some Features that Made us Unique',
      }),
    ).toHaveLength(2)
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Choose the Perfect Plan for you' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Frequently Asked Questions' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Download This App Today!' }),
    ).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
