import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('composes every section in order', () => {
    const { container } = render(<Page />)
    const sectionIds = Array.from(container.querySelectorAll('section'))
      .map((section) => section.id)
      .filter(Boolean)
    expect(sectionIds).toEqual([
      'home',
      'about',
      'games',
      'recent-update',
      'gallery',
      'testimonials',
      'pricing',
      'faq',
      'blog',
      'newsletter',
    ])
    expect(screen.getByRole('navigation', { name: /main/i })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
