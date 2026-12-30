import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders a full-viewport hero with a cover photo background', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#hero') as HTMLElement
    expect(section).not.toBeNull()
    // Seeded placeholder recreating the source Hawaii photo (no copied asset).
    expect(section.style.backgroundImage).toContain('picsum.photos/seed/voyagely-hero/1461/973')
    expect(section.className).toMatch(/min-h-screen/)
    expect(section.className).toMatch(/bg-cover/)
    expect(section.className).toMatch(/bg-center/)
    expect(section.className).toMatch(/bg-no-repeat/)
  })

  it('renders the header with the VOYAGELY wordmark and a grid menu icon', () => {
    const { container } = render(<Page />)

    const header = container.querySelector('header') as HTMLElement
    expect(header).not.toBeNull()
    // Source .header: flex, space-between, align-items center, padding 50px 57px.
    expect(header.className).toMatch(/justify-between/)
    expect(header.className).toMatch(/items-center/)
    expect(header.className).toMatch(/px-\[57px\]/)
    expect(header.className).toMatch(/py-\[50px\]/)

    const wordmark = screen.getByText('VOYAGELY')
    expect(wordmark.className).toMatch(/font-bold/)
    expect(wordmark.className).toMatch(/uppercase/)
    expect(wordmark.className).toMatch(/text-white/)

    expect(screen.getByLabelText('Menu')).toBeInTheDocument()
  })

  it('renders NO navbar chrome (one-section form demo)', () => {
    const { container } = render(<Page />)

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(container.querySelectorAll('section')).toHaveLength(1)
    expect(container.querySelector('main')).not.toBeNull()
  })

  it('closes the page with a Component Dock credit link', () => {
    render(<Page />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()
    expect(footer).toHaveTextContent('More templates at')
    const link = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    expect(footer).toContainElement(link)
  })
})
