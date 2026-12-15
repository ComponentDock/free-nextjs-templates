import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the navbar, all sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(within(screen.getByRole('main')).getByRole('heading', { level: 1 })).toHaveTextContent(
      /Build Your Dream/i,
    )
    for (const heading of [
      'Alex Complex for residence',
      'Some Features that Made us Unique',
      'Why we are the best',
      'Latest From Blog',
    ]) {
      expect(
        within(screen.getByRole('main')).getByRole('heading', { name: heading }),
      ).toBeInTheDocument()
    }

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual(['home', 'feature', 'project', null, 'service', null, 'blog'])
  })

  it('resolves every in-page anchor to an element that exists', () => {
    const { container } = render(<Page />)

    const anchors = Array.from(container.querySelectorAll('a[href^="#"]'))
    expect(anchors.length).toBeGreaterThan(0)

    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')!.slice(1)
      expect(document.getElementById(id)).not.toBeNull()
    }
  })

  it('renders the copyright and Component Dock credit in the footer', () => {
    render(<Page />)

    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByText(/© 2026 Edifice\. All rights reserved/i)).toBeInTheDocument()

    const credit = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
