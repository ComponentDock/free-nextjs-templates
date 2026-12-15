import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Navbar } from './Navbar'

describe('Navbar', () => {
  it('renders the topbar, site name, links, and dark-mode toggle', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /youremail@domain\.com/i })).toHaveAttribute(
      'href',
      'mailto:youremail@domain.com',
    )
    expect(screen.getByRole('link', { name: /\+1 291 2830 302/i })).toHaveAttribute(
      'href',
      'tel:+129****0302',
    )
    expect(screen.getByRole('link', { name: /Anvil/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Home/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /About/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Services/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Contact/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Dark mode/i })).toBeInTheDocument()
  })

  it('toggles the dark class on the document root', async () => {
    const user = (await import('@testing-library/user-event')).default
    render(<Navbar />)
    const toggle = screen.getByRole('button', { name: /Dark mode/i })
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(screen.getByRole('button', { name: /Light mode/i })).toBeInTheDocument()
    await user.click(toggle)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('removes the dark class when the navbar unmounts', async () => {
    const user = (await import('@testing-library/user-event')).default
    const { unmount } = render(<Navbar />)
    await user.click(screen.getByRole('button', { name: /Dark mode/i }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    unmount()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('opens and closes the mobile menu', async () => {
    const user = (await import('@testing-library/user-event')).default
    render(<Navbar />)
    expect(screen.queryByRole('navigation', { name: /Mobile menu/i })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Open menu/i }))
    expect(screen.getByRole('navigation', { name: /Mobile menu/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Close menu/i }))
    expect(screen.queryByRole('navigation', { name: /Mobile menu/i })).not.toBeInTheDocument()
  })

  it('closes the mobile menu when a mobile link is clicked', async () => {
    const user = (await import('@testing-library/user-event')).default
    render(<Navbar />)
    await user.click(screen.getByRole('button', { name: /Open menu/i }))
    const aboutLinks = screen.getAllByRole('link', { name: /About/i })
    const mobileLink = aboutLinks[aboutLinks.length - 1]!
    await user.click(mobileLink)
    expect(screen.queryByRole('navigation', { name: /Mobile menu/i })).not.toBeInTheDocument()
  })
})
