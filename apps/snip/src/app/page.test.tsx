import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Snip/ })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: 'Experienced and traditional stylish barber shop',
      }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'About Us' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Services' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Pricing List' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Expert Team' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('link', { name: /Snip/ })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Useful Links' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Contact us' })).toBeInTheDocument()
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
      'Experienced and traditional stylish barber shop',
      'About Us',
      'Our Services',
      'Pricing List',
      'Expert Team',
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
