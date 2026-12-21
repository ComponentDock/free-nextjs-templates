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
    expect(within(banner).getByRole('link', { name: /Razor/ })).toHaveAttribute('href', '#home')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: /We Will Make Your Style/ }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Services' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /A Smooth Barber Experience/ }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Expert Team' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Photos of Our Events' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Price & Plans' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'People Say About Our Barber' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Make An Appointment' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Recent Post' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(
      within(contentinfo).getByRole('heading', { name: 'Have a Question?' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (service/team/plan/post titles) interleave with section
    // headings, so assert each section heading appears after the previous
    // one rather than as one contiguous list.
    const expectedOrder = [
      'We Will Make Your Style of Your Dreams',
      'Our Services',
      'A Smooth Barber Experience In Your Town',
      'Our Expert Team',
      'Watch Our Video Popular Hair Style',
      'Photos of Our Events',
      'Price & Plans',
      'People Say About Our Barber',
      'Make An Appointment',
      'Recent Post',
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
