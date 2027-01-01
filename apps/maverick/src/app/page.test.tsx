import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('renders every section in the source order', () => {
    const { container } = render(<Page />)
    const ids = [...container.querySelectorAll('main > [id]')].map((node) => node.id)
    expect(ids).toEqual([
      'home-section',
      'about-section',
      'resume-section',
      'services-section',
      'skills-section',
      'projects-section',
      'blog-section',
      'section-counter',
      'contact-section',
    ])
    expect(screen.getByRole('heading', { level: 1, name: "I'm Alex Maverick" })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'About Me' })).toBeInTheDocument()
    /* "Services" appears twice — the section heading and the footer column. */
    expect(screen.getAllByRole('heading', { level: 2, name: 'Services' }).length).toBeGreaterThan(0)
    expect(
      screen.getByRole('heading', { level: 2, name: "I'm Available for freelancing" }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Contact Me' })).toBeInTheDocument()
  })

  it('exposes the header, main landmark, and footer', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
