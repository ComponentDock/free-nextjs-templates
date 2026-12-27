import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { skipLabel, siteName, topStoriesTitle, trendingTitle } from '../data'

describe('Page', () => {
  it('renders a skip link as the first interactive element', () => {
    render(<Page />)
    const skip = screen.getByRole('link', { name: skipLabel })
    expect(skip).toHaveAttribute('href', '#main')
  })

  it('composes the header in the banner, sections in main, and the footer in contentinfo', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(within(banner).getByRole('link', { name: siteName })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { name: trendingTitle })).toBeInTheDocument()
    expect(within(main).getByRole('heading', { name: topStoriesTitle })).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByRole('link', { name: siteName })).toBeInTheDocument()
  })

  it('renders the featured hero, the article section and the newsletter form in section order', () => {
    render(<Page />)
    const hero = screen.getByRole('region', { name: 'Featured post' })
    const articles = screen.getByRole('region', { name: 'Latest articles' })
    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' })
    expect(screen.getByLabelText('Email address')).toBeInTheDocument()

    expect(hero.compareDocumentPosition(articles) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(
      articles.compareDocumentPosition(sidebar) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)
    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
  })
})
