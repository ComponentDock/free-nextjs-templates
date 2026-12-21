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
    expect(within(banner).getByRole('link', { name: /Crewcut/ })).toHaveAttribute('href', '#home')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: 'HairStyle is a Must try Fashion for all Occasion',
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'What We Can Do for You' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Some Features that Made us Unique' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Experienced Mentor Team' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Choose the Perfect Plan for you' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'If you need, Just drop us a line' }),
    ).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Follow Us' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (service/feature/team/plan/contact titles) interleave
    // with section headings, so assert each section heading appears after
    // the previous one rather than as one contiguous list.
    const expectedOrder = [
      'HairStyle is a Must try Fashion for all Occasion',
      'What We Can Do for You',
      'Some Features that Made us Unique',
      'We Believe that Interior beautifies the Total Architecture',
      'Experienced Mentor Team',
      'Choose the Perfect Plan for you',
      'If you need, Just drop us a line',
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
