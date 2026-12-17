import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('composes the skip link, header, sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getAllByRole('banner')).toHaveLength(1)
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1)

    const skip = screen.getByRole('link', { name: /skip to main content/i })
    expect(skip).toHaveAttribute('href', '#main')
    expect(document.getElementById('main')).not.toBeNull()

    const main = within(screen.getByRole('main'))
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(/Find Your Dream Home/)
    expect(main.getByRole('heading', { level: 2, name: 'Featured Properties' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Why Choose Keyhaven' })).toBeInTheDocument()
    expect(main.getByRole('heading', { level: 2, name: 'Meet Our Agents' })).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'What Our Clients Say' }),
    ).toBeInTheDocument()
    expect(
      main.getByRole('heading', { level: 2, name: 'Ready to Find Your Dream Home?' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order inside main', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section')).map((section) =>
      section.getAttribute('id'),
    )
    expect(sections).toEqual([
      'home', // hero
      null, // stats strip (no id in the reference)
      'properties',
      'why-choose',
      'agents',
      null, // testimonials (no id in the reference)
      null, // CTA banner (no id in the reference)
    ])
  })

  it('shows one level-1, five level-2, eleven level-3, and three level-4 headings', () => {
    render(<Page />)
    // h1: the hero headline. h2: Featured Properties, Why Choose Keyhaven,
    // Meet Our Agents, What Our Clients Say, Ready to Find Your Dream Home? — 5.
    // h3: 4 property cards + 4 why-choose features + 3 agent cards — 11.
    // h4: the footer's Quick Links / Neighborhoods / Contact Us columns — 3.
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(11)
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(3)
  })

  it('keeps the dangling anchor set exactly {""}', () => {
    const { container } = render(<Page />)
    const anchors = Array.from(container.querySelectorAll('a[href]'))
    expect(anchors.length).toBeGreaterThan(0)

    // Every section anchor resolves (#home, #properties, #agents,
    // #why-choose, #contact on the footer, #main on the skip link). The
    // reference keeps decorative "#" hrefs (footer socials, neighborhoods,
    // legal links) with no in-page target — this port does not invent ids or
    // re-point hrefs, so the dangling set is exactly {""}.
    const dangling = new Set<string>()
    for (const anchor of anchors) {
      const href = anchor.getAttribute('href') ?? ''
      if (!href.startsWith('#')) continue // external links (Component Dock)
      const target = href.slice(1)
      if (target !== '' && document.getElementById(target)) continue
      dangling.add(target)
    }
    expect([...dangling].sort()).toEqual([''])
  })
})
