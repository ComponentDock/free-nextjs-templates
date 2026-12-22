import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Sienna/ })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: 'We Specialize In All Phase Of Hair' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'We Are Artist, Hair Is My Canvas' }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Our Strength Is Your Smart Beauty' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'View Our Work' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Services' })).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: 'Experience Staff Change Your Look' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Pricing Plan' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Testimonials' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Blog' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Quick Links' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Contact Us' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // The feature/service card headings interleave with the section
    // headings, so assert each section heading appears after the previous
    // one rather than as one contiguous list.
    const expectedOrder = [
      'We Specialize In All Phase Of Hair',
      'We Are Artist, Hair Is My Canvas',
      'Our Strength Is Your Smart Beauty',
      'View Our Work',
      'Our Services',
      'Experience Staff Change Your Look',
      'Pricing Plan',
      'Testimonials',
      'Our Blog',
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
