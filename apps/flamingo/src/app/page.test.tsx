import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'
import { featuredPosts, newsletterHeading } from '../data'

describe('Page', () => {
  it('composes the header, main and footer landmarks with sections in order', () => {
    const { container } = render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    const headings = Array.from(container.querySelectorAll('h3, h4')).map((h) =>
      h.textContent?.trim(),
    )
    expect(headings[0]).toBe(featuredPosts[0]!.headline)
    const order = [
      'Popular Posts',
      'Post Categories',
      'Tag Clouds',
      'About Us',
      newsletterHeading,
      'Instagram Feed',
      'Let us be social',
    ]
    for (let i = 0; i < order.length; i += 1) {
      expect(headings.indexOf(order[i]!)).toBeGreaterThan(-1)
    }
    expect(headings.indexOf('Popular Posts')).toBeLessThan(headings.indexOf('Post Categories'))
    expect(headings.indexOf('Post Categories')).toBeLessThan(headings.indexOf('Tag Clouds'))
    expect(headings.indexOf('About Us')).toBeLessThan(headings.indexOf(newsletterHeading))
    expect(headings.indexOf(newsletterHeading)).toBeLessThan(headings.indexOf('Instagram Feed'))
    expect(headings.indexOf('Instagram Feed')).toBeLessThan(headings.indexOf('Let us be social'))
  })

  it('renders key sections end to end', () => {
    render(<Page />)

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Flamingo' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Featured posts' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Blog posts' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Search Posts')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email Address')).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
