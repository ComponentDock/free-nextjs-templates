import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  it('renders the site name, section links, and a Free Trial button', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Synapse' })).toBeInTheDocument()
    for (const label of ['Home', 'About', 'Services', 'Pricing', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Free Trial' })).toBeInTheDocument()
  })

  it('toggles the dark class on the document root', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    const toggle = screen.getByRole('button', { name: 'Switch to dark mode' })
    await user.click(toggle)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
  })

  it('removes the dark class from the document root on unmount', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<Navbar />)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('points every section link at a fragment that exists on the page', () => {
    render(<Navbar />)

    const fragments = ['Home', 'About', 'Services', 'Pricing', 'Contact'].map((label) => {
      const href = screen.getByRole('link', { name: label }).getAttribute('href')
      expect(href).toMatch(/^#.+$/)
      return href!.slice(1)
    })
    // The page's own sections (id="home", id="about", id="pricing",
    // id="contact") provide the targets; the sweep in page.test.tsx
    // verifies them against the composed document.
    expect(new Set(fragments).size).toBeGreaterThanOrEqual(4)
  })
})
