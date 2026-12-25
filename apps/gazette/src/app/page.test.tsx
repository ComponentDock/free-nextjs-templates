import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the top bar, navbar, hero, blog sections, sidebar and footer', () => {
    render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Gazette')
    expect(screen.getAllByRole('searchbox')).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Lifestyle Category' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'More Blog Posts' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Popular Posts' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Categories' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Tags' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
    expect(screen.getByText(/Made with/i)).toBeInTheDocument()
  })
})
