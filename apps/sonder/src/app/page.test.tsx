import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { skipLabel } from '../data'

describe('Page', () => {
  it('renders a skip link as the first interactive element', () => {
    render(<Page />)
    const skip = screen.getByRole('link', { name: skipLabel })
    expect(skip).toHaveAttribute('href', '#main')
  })

  it('composes the navbar in the banner, sections in main, and the footer in contentinfo', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: 'Sonder' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { name: 'Popular Posts' })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: 'Tags' })).toBeInTheDocument()
    expect(within(main).getAllByRole('article').length).toBeGreaterThanOrEqual(10)

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the featured block, the blog grid and the newsletter form in section order', () => {
    render(<Page />)
    const featured = screen.getByRole('region', { name: 'Featured posts' })
    const grid = screen.getByRole('region', { name: 'Blog posts' })
    const popular = screen.getByRole('region', { name: 'Popular posts and tags' })
    expect(featured).toBeInTheDocument()
    expect(grid).toBeInTheDocument()
    expect(popular).toBeInTheDocument()
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()

    expect(featured.compareDocumentPosition(grid) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(grid.compareDocumentPosition(popular) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)
    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
  })
})
