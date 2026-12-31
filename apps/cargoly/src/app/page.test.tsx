import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('composes all sections in the original order', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: 'Cargoly' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    const sections = within(main).getAllByRole('region')
    expect(sections.map((section) => section.getAttribute('aria-label'))).toEqual([
      'Hero',
      'About',
      'Services',
      'Call to action',
      'Delivery process',
      'Quote request',
      'Recent deliveries',
      'Latest blog',
    ])
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
