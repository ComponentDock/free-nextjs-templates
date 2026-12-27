import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the page in the reference section order', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()

    const hero = screen.getByRole('region', { name: 'Featured posts' })
    const intro = screen.getByRole('region', { name: 'Magazine intro' })
    const latest = screen.getByRole('region', { name: 'Latest posts' })
    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' })
    const instagram = screen.getByRole('region', { name: 'Follow us @ Instagram' })

    expect(hero.compareDocumentPosition(intro) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(intro.compareDocumentPosition(latest) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(latest.compareDocumentPosition(sidebar) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(
      sidebar.compareDocumentPosition(instagram) & Node.DOCUMENT_POSITION_FOLLOWING,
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
