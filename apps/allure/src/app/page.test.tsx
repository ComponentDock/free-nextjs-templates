import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the header, sections, and footer in their landmarks', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /allure/i })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: /show stopper/i,
      }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /model management/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /see the models/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /model of the week/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /contact us/i })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByText('Model Agency')).toBeInTheDocument()
    expect(within(contentinfo).getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual([
      'home',
      'about',
      'models',
      '',
      'contact',
    ])
  })
})
