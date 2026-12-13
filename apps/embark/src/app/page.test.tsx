import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toMatch(/Promote Your Products/)

    expect(
      screen.getByRole('heading', { level: 2, name: /Simple, Transparent Pricing/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Advantage of using our products/ }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Our Customers Feedback/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /About Us/ })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /Start a Conversation/ }),
    ).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    const { container } = render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map(
      (section) => section.id || section.getAttribute('aria-label'),
    )
    expect(sections).toEqual(['home', 'pricing', 'features', 'testimonials', 'about', 'contact'])

    // The navbar precedes main and the footer follows it.
    expect(container.querySelector('header')).not.toBeNull()
    expect(container.querySelector('footer')).not.toBeNull()
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)

    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(6)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0)
  })

  it('opens and closes the auth modal from the navbar', async () => {
    const user = userEvent.setup()
    render(<Page />)

    await user.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(screen.getByRole('dialog', { name: /Sign in or Sign up/ })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close sign-in modal' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders the Embark brand and credits Component Dock', () => {
    const { container } = render(<Page />)
    const html = container.innerHTML.toLowerCase()

    // The negative provenance check (no source-site name anywhere in
    // apps/embark) is enforced repo-wide by the grep gate; here the page
    // itself must carry the brand and the marketplace credit.
    expect(html).toContain('embark')
    expect(html).toContain('componentdock.com')
  })
})
