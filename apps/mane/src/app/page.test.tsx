import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Mane/ })).toHaveAttribute('href', '#home')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: 'We are professional care for your hair',
      }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Services Menu' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Make an Appointment' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Makeup Artist' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our gallery' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Prices' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Happy Customer' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Information' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Links' })).toBeInTheDocument()
    expect(
      within(contentinfo).getByRole('heading', { name: 'Have a Questions?' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // The service, team and pricing card headings interleave with the
    // section headings, so assert each section heading appears after the
    // previous one rather than as one contiguous list.
    const expectedOrder = [
      'We are professional care for your hair',
      'Services Menu',
      'Make an Appointment',
      'Makeup Artist',
      'Our gallery',
      'Our Prices',
      'Happy Customer',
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
