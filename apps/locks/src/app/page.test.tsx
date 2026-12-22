import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and the footer in landmarks', () => {
    render(<Page />)

    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: /Locks/ })).toHaveAttribute('href', '#home')
    expect(within(banner).getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument()
    expect(within(banner).getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(within(banner).getByRole('button', { name: 'Open menu' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: /we will make you stylish/i }),
    ).toBeInTheDocument()
    expect(
      within(main).getByRole('heading', { level: 2, name: /welcome to locks a hair salon/i }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our services/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /what we do/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /plan & pricing/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /save up to 25% off/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our hair stylist/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our shop/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /our gallery/i })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: /recent from blog/i })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(
      within(contentinfo).getByRole('heading', { name: /have a questions/i }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const headings = Array.from(main.querySelectorAll('h1, h2, h3')).map(
      (heading) => heading.textContent,
    )

    const expectedOrder = [
      'We will make you stylish',
      'Welcome to Locks A Hair Salon',
      'Our Services',
      'What We Do',
      'Plan & Pricing',
      'Save up to 25% Off',
      'Our Hair Stylist',
      'Our Shop',
      'Our Gallery',
      'Recent from blog',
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
