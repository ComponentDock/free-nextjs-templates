import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: 'Tressly' })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: 'Welcome to Tressly' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Welcome to Hair Salon' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Featured Services' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'About Tressly' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Experience Our Outstanding Services' }),
    ).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('link', { name: 'Tressly' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Quick Menu' })).toBeInTheDocument()
    expect(
      within(contentinfo).getByRole('heading', { name: 'Subscribe Newsletter' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // The service card headings interleave with the section headings, so
    // assert each section heading appears after the previous one rather
    // than as one contiguous list.
    const expectedOrder = [
      'Welcome to Tressly',
      'Welcome to Hair Salon',
      'Featured Services',
      'About Tressly',
      'Experience Our Outstanding Services',
    ]
    let previous = -1
    for (const title of expectedOrder) {
      const index = headings.findIndex((text, position) => position > previous && text === title)
      expect(index, `heading "${title}" is missing or out of order`).toBeGreaterThan(previous)
      previous = index
    }
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
