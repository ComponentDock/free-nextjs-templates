import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { bannerHeadline, skipLabel, siteName } from '../data'

describe('Page', () => {
  it('renders a skip link pointing to main content', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: skipLabel })).toHaveAttribute('href', '#main')
  })

  it('lays out the banner, main, and footer landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(
      within(screen.getByRole('banner')).getByRole('link', { name: siteName }),
    ).toBeInTheDocument()
  })

  it('orders the sections Navbar, Banner, Blog posts, Pagination, Sidebar, Footer', () => {
    render(<Page />)
    const banner = screen.getByRole('region', { name: 'Home banner' })
    const blog = screen.getByRole('region', { name: 'Blog posts' })
    const pager = screen.getByRole('navigation', { name: 'Pagination' })
    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' })
    const footer = screen.getByRole('contentinfo')

    expect(screen.getByRole('main').contains(banner)).toBe(true)
    expect(banner.compareDocumentPosition(blog) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(blog.compareDocumentPosition(pager) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(pager.compareDocumentPosition(sidebar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(sidebar.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('shows the banner headline as the page heading inside main', () => {
    render(<Page />)
    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('heading', { level: 1, name: bannerHeadline }),
    ).toBeInTheDocument()
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)
    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
    expect(shell).toHaveClass('text-muted')
  })
})
