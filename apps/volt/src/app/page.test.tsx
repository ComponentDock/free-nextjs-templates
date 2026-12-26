import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { brandName, featured, newsletterLabel, verticalPosts } from '../data'

describe('Page', () => {
  it('composes the sidebar, mobile navigation and blog grid', () => {
    render(<Page />)

    // Sidebar content renders twice: the fixed desktop aside + the drawer.
    expect(screen.getAllByRole('heading', { level: 1, name: brandName })).toHaveLength(2)
    expect(screen.getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument()
    expect(screen.getAllByLabelText(newsletterLabel)).toHaveLength(2)
    // Nav links (2 sets) + category links named "Travel" across the cards.
    expect(screen.getAllByRole('link', { name: 'Travel' }).length).toBeGreaterThanOrEqual(4)

    expect(screen.getByRole('heading', { name: featured.post.title })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: verticalPosts[0]!.title })).toBeInTheDocument()
  })

  it('renders the Component Dock credit footer', () => {
    render(<Page />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()
    const link = screen.getByRole('link', { name: 'Component Dock' })
    expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
  })

  it('carries the id="top" anchor target used by in-page links', () => {
    const { container } = render(<Page />)

    expect(container.querySelector('#top')).not.toBeNull()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Mobile navigation' })).toBeInTheDocument()
  })
})
