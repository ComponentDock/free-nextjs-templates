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
    expect(within(banner).getByRole('link', { name: /Shear/ })).toHaveAttribute('href', '#home')

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: 'More Than Just A Haircut' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Welcome To Shear!' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Services & Pricing' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'More Hair Styles' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'More Services' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Top Client Says' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Our Blog' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Quality Haircut' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Newsletter' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (pricing/style/service/post titles) interleave with
    // section headings, so assert each section heading appears after the
    // previous one rather than as one contiguous list.
    const expectedOrder = [
      'More Than Just A Haircut',
      'Welcome To Shear!',
      'Services & Pricing',
      'More Hair Styles',
      'More Services',
      'Our Top Client Says',
      'Our Blog',
      'Quality Haircut',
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
