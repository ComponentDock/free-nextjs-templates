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
      within(main).getByRole('heading', {
        level: 1,
        name: 'Stay connected together in your own business network',
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', {
        level: 2,
        name: 'Finally focus on my marketing strategy and delegate',
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', {
        level: 2,
        name: 'You have the power to personalize your website coding.',
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', {
        level: 2,
        name: 'Personalized experiences are proven to increase conversions',
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Amazing customer review' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Start finding your dream job' }),
    ).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
