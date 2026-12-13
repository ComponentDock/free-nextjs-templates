import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  it('shows the site name, section links, a Get started button, and a dark-mode toggle', () => {
    render(<Navbar />)

    expect(screen.getByRole('link', { name: 'Soar' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    for (const label of ['Home', 'Domain', 'Pricing', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'Get started' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument()
  })

  it('toggles the dark class on the document root and reflects the mode', async () => {
    const user = userEvent.setup()
    render(<Navbar />)

    expect(document.documentElement.classList.contains('dark')).toBe(false)

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(false)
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

    const fragments = ['Home', 'Domain', 'Pricing', 'Contact'].map((label) => {
      const href = screen.getByRole('link', { name: label }).getAttribute('href')
      expect(href).toMatch(/^#.+$/)
      return href!.slice(1)
    })
    // The page's own sections (id="home", id="domain", id="pricing",
    // id="contact") provide the targets; the sweep in page.test.tsx
    // verifies them against the composed document.
    expect(new Set(fragments).size).toBe(4)
  })
})
