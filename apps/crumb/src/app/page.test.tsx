import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { footerCredit, heroSlides, instagramHeading, latestPosts } from '../data'

describe('Page', () => {
  it('composes every section', () => {
    render(<Page />)

    // The first hero slide title also appears as a blog post and a latest post.
    expect(screen.getAllByRole('heading', { name: heroSlides[0]!.title })).toHaveLength(3)
    expect(
      screen.getByRole('heading', { name: 'Fried Pizzas on parchment paper with basil.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: latestPosts[0]!.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: instagramHeading })).toBeInTheDocument()
    expect(screen.getByText(footerCredit, { exact: false })).toBeInTheDocument()
  })

  it('renders landmarks in order: banner, hero, featured, blog, instagram, footer', () => {
    const { container } = render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Blog posts' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument()

    const sections = Array.from(container.querySelectorAll('header, main > section, footer')).map(
      (el) => el.tagName.toLowerCase(),
    )
    expect(sections).toEqual(['header', 'section', 'section', 'section', 'footer'])
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: /component dock/i })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
