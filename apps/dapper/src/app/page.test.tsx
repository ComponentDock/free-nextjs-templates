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
    expect(within(banner).getByRole('link', { name: /Dapper/ })).toHaveAttribute('href', '#home')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: 'HairStyle is a Must Try Fashion' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'We Believe that Interior beauty Lasts Long' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'What We Can Do for You' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Select Your Style' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'We Have All Famous Barbers' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('blockquote')).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Choose Your Package' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Latest From Blog' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'About Me' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Newsletter' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Follow Me' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (service/blog/pricing titles) interleave with section
    // headings, and the testimonial band has no heading (a blockquote), so
    // assert each section heading appears after the previous one rather than
    // as one contiguous list.
    const expectedOrder = [
      'HairStyle is a Must Try Fashion',
      'We Believe that Interior beauty Lasts Long',
      'What We Can Do for You',
      'Select Your Style',
      'We Have All Famous Barbers',
      'Choose Your Package',
      'Latest From Blog',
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
