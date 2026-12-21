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
    expect(within(banner).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#home')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: /Porsche Cayenne S/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'What We Offers' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: /We Are a Trusted Name In Auto/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Best Vehicle Offers' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Why People Choose Us' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Latest News Updates' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(
      within(contentinfo).getByRole('heading', { name: 'Contact Us Now!' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (service titles, car models, post titles) interleave with
    // the section headings, so assert each section heading appears after the
    // previous one rather than as one contiguous list.
    const expectedOrder = [
      'Porsche Cayenne S',
      'What We Offers',
      'We Are a Trusted Name In Auto',
      'Best Vehicle Offers',
      'Why People Choose Us',
      'Latest News Updates',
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
