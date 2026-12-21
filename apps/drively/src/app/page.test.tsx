import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

beforeEach(() => {
  document.documentElement.classList.remove('dark')
})

describe('Page', () => {
  it('composes every section in the main landmark', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { level: 2, name: /Range Rover S7/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Begin your trip here/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Our Offer/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Our services/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /How it works/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Customer Testimony/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Our Blog/i })).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map((heading) =>
      heading.textContent?.trim(),
    )

    // The section headings are interleaved with card headings (car names,
    // step titles, post titles), so assert each section heading appears
    // after the previous one rather than as one contiguous list.
    const expectedOrder = [
      'Range Rover S7',
      'Begin your trip here',
      'Our Offer',
      'Our services',
      'How it works',
      'Customer Testimony',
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
