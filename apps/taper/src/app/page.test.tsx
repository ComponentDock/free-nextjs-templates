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
    expect(within(banner).getByRole('link', { name: /Taper/ })).toHaveAttribute('href', '#home')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', {
        level: 1,
        name: 'Our Hair Style make your look elegance',
      }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { name: '52 Years Of Experience In Hair cut!' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Professional Services' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Professional Teams' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Best Pricing' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'our image gellary' })).toBeInTheDocument()
    expect(within(main).getByRole('blockquote')).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'our recent news' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Information' })).toBeInTheDocument()
    expect(within(contentinfo).getByRole('heading', { name: 'Explore' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Service/team/blog card headings interleave with the section headings,
    // so assert each section heading appears after the previous one rather
    // than as one contiguous list.
    const expectedOrder = [
      'Our Hair Style make your look elegance',
      '52 Years Of Experience In Hair cut!',
      'Professional Services',
      'Professional Teams',
      'Our Best Pricing',
      'our image gellary',
      'What Our Clients Say',
      'our recent news',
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
