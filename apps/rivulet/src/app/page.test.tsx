import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { metadata } from './layout'
import { heroTitle, navItems, posts, testimonials, testimonialsLabel } from '../data'

describe('Page', () => {
  it('sets the document title via the layout metadata', () => {
    expect(metadata.title).toBe('Rivulet — Photography Blog')
    expect(metadata.description).toContain('Rivulet')
    expect(metadata.description).toContain('Next.js')
  })

  it('composes all sections in landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: heroTitle })).toBeInTheDocument()
    for (const post of posts) {
      expect(screen.getByRole('region', { name: post.title })).toBeInTheDocument()
    }
    expect(screen.getByRole('region', { name: testimonialsLabel })).toBeInTheDocument()
    expect(screen.getByText(testimonials[0]!.quote)).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })

  it('opens the full-screen menu from the header', async () => {
    const user = userEvent.setup()
    render(<Page />)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(screen.getByRole('navigation', { name: 'Menu' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: navItems[0] })).toBeInTheDocument()
  })
})
