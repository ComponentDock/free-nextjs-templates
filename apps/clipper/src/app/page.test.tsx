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
    expect(within(main).getByRole('heading', { level: 1, name: 'Clipper' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Services' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Barber Features' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Good Looking Style' })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('heading', { name: 'Connect' })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // Card headings (service titles, feature titles) interleave with the
    // section headings, so assert each section heading appears after the
    // previous one rather than as one contiguous list.
    const expectedOrder = [
      'Clipper',
      'Services',
      'Barber Features',
      'Appoint a Haircut Today and Get 25% discount',
      'Good Looking Style',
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
