import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { categoryColumns, footerCopyright, heroSlides, popularHeading, retroLabel } from '../data'

describe('Page', () => {
  it('composes every section', () => {
    render(<Page />)

    // Header
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Homepage/ }).length).toBeGreaterThan(0)
    // Hero slider shows the first slide title
    expect(screen.getByRole('heading', { name: heroSlides[0]!.title })).toBeInTheDocument()
    // Featured strip (3 entries)
    expect(screen.getByRole('region', { name: 'Featured posts' })).toBeInTheDocument()
    // Retro layout
    expect(screen.getByRole('region', { name: retroLabel })).toBeInTheDocument()
    // Popular posts
    expect(screen.getByRole('heading', { name: popularHeading })).toBeInTheDocument()
    // Category columns
    for (const column of categoryColumns) {
      expect(screen.getByRole('heading', { name: column.heading })).toBeInTheDocument()
    }
    // Footer
    expect(screen.getByText(footerCopyright(new Date().getFullYear()))).toBeInTheDocument()
  })

  it('renders landmarks in order: banner, five sections, footer', () => {
    const { container } = render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Featured stories' })).toBeInTheDocument()

    const landmarks = Array.from(container.querySelectorAll('header, main section, footer')).map(
      (el) => el.tagName.toLowerCase(),
    )
    expect(landmarks).toEqual([
      'header',
      'section',
      'section',
      'section',
      'section',
      'section',
      'footer',
    ])
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)

    const credit = screen.getByRole('link', { name: /component dock/i })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
