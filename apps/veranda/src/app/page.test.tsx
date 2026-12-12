import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Page from './page'

afterEach(() => {
  vi.useRealTimers()
})

describe('Page', () => {
  it('renders one page in the reference band order', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main-content',
    )

    for (const id of [
      'channels',
      'discussions',
      'members',
      'events',
      'pricing',
      'testimonials',
      'faq',
      'contact',
    ]) {
      expect(document.getElementById(id)).not.toBeNull()
    }

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toContain('Every good idea starts')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('renders the band headings as h2 in DOM order', () => {
    render(<Page />)

    const headings = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)
    expect(headings).toEqual([
      'Find the room where your problem is normal',
      'What the community is working through today',
      'The people who make it worth showing up',
      'Show up live, or catch the recording',
      'Free to read, paid to belong',
      'Small enough to be known, big enough to be useful',
      'Before you join',
      'The room is already talking',
    ])
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)

    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(30)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0)
  })

  it('renders the Veranda brand and credits Component Dock', () => {
    const { container } = render(<Page />)
    const html = container.innerHTML.toLowerCase()

    // The negative provenance check (no source-site name or original design
    // name anywhere in apps/veranda) is enforced repo-wide by the grep gate;
    // here the page itself must carry the brand and the marketplace credit.
    expect(html).toContain('veranda')
    expect(html).toContain('componentdock.com')
  })

  it('dismisses the cookie strip into state and frees the phone action bar', async () => {
    const user = userEvent.setup()
    render(<Page />)

    expect(screen.queryByRole('dialog', { name: 'Cookie notice' })).not.toBeInTheDocument()
    expect(screen.getByTestId('mobile-cta')).toBeInTheDocument()

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1600))
    })

    expect(screen.getByRole('dialog', { name: 'Cookie notice' })).toBeInTheDocument()
    expect(screen.queryByTestId('mobile-cta')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Accept All' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByTestId('mobile-cta')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Back to top' }))
  })
})
