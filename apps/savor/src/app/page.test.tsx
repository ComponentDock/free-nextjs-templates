import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { blogPosts, footerCopyright, heroSlides, instagramHeading } from '../data'

describe('Page', () => {
  it('composes every section', () => {
    render(<Page />)

    expect(screen.getByRole('heading', { name: heroSlides[0]!.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: blogPosts[0]!.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: instagramHeading })).toBeInTheDocument()
    expect(screen.getByText(footerCopyright, { exact: false })).toBeInTheDocument()
  })

  it('renders landmarks in order: banner, hero, categories, blog grid, footer', () => {
    const { container } = render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Featured stories' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Blog posts' })).toBeInTheDocument()
    // "Categories" names two regions (the tile grid and the sidebar widget).
    expect(screen.getAllByRole('region', { name: 'Categories' })).toHaveLength(2)

    const landmarks = Array.from(container.querySelectorAll('header, main > section, footer')).map(
      (el) => el.tagName.toLowerCase(),
    )
    expect(landmarks).toEqual(['header', 'section', 'section', 'footer'])
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: /component dock/i })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
