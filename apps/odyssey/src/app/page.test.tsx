import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { heroHeadline, skipLabel, siteName } from '../data'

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
      within(screen.getByRole('banner')).getByRole('navigation', {
        name: 'Main navigation',
      }),
    ).toBeInTheDocument()
    expect(
      within(screen.getByRole('banner')).getByRole('link', { name: siteName }),
    ).toBeInTheDocument()
  })

  it('orders the sections Navbar, Hero, Featured posts, Blog posts, Sidebar, Footer', () => {
    render(<Page />)
    const hero = screen.getByRole('region', { name: 'Travel destinations slideshow' })
    const slider = screen.getByRole('region', { name: 'Featured posts' })
    const blog = screen.getByRole('region', { name: 'Blog posts' })
    const pager = screen.getByRole('navigation', { name: 'Blog pagination' })
    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' })
    const footer = screen.getByRole('contentinfo')

    expect(screen.getByRole('main').contains(hero)).toBe(true)
    expect(hero.compareDocumentPosition(slider) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(slider.compareDocumentPosition(blog) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(blog.compareDocumentPosition(pager) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(pager.compareDocumentPosition(sidebar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(sidebar.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('shows the two-line hero headline as the page heading inside main', () => {
    render(<Page />)
    const main = screen.getByRole('main')
    const heading = within(main).getByRole('heading', { level: 1 })
    expect(heading.textContent).toContain(heroHeadline[0])
    expect(heading.textContent).toContain(heroHeadline[1])
    expect(within(main).getByRole('heading', { name: /It's Hurricane Season/ })).toBeInTheDocument()
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)
    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
    expect(shell).toHaveClass('text-ink')
  })
})
