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
      'features-section',
      'services-section',
      'about-section',
      'milestones-section',
      'cta-section',
    ])
    expect(screen.getByRole('heading', { level: 2, name: 'The Best Hosting' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Our Best Services' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'We Generate Trust' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: 'We are here to help you get started' }),
    ).toBeInTheDocument()
  })

  it('exposes the header, main landmark, and footer', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
