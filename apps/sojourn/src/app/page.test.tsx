import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { skipLabel, siteName } from '../data'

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

  it('orders the sections Header, Featured slides, Blog posts, Sidebar, Instagram strip, Footer', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    const slider = screen.getByRole('region', { name: 'Featured slides' })
    const grid = screen.getByRole('region', { name: 'Blog posts' })
    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' })
    const strip = screen.getByRole('region', { name: 'Instagram strip' })
    const footer = screen.getByRole('contentinfo')

    expect(banner.compareDocumentPosition(slider) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(slider.compareDocumentPosition(grid) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(grid.compareDocumentPosition(sidebar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(sidebar.compareDocumentPosition(strip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(strip.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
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
