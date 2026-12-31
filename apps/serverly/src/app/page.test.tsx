import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('composes header, main and footer landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders every section in the original 1:1 order', () => {
    const { container } = render(<Page />)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Choose the perfect hosting' }),
    ).toBeInTheDocument()
    for (const heading of [
      'Why Choose us?',
      'The package 4 you',
      'Choose the best service',
      'The best servers',
    ]) {
      expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
    }
    // Section order: hero → domain strip → why → pricing → splits → footer.
    const main = container.querySelector('main')
    const order = Array.from(main?.querySelectorAll('h1, h2') ?? []).map((node) => node.textContent)
    expect(order).toEqual([
      'Choose the perfect hosting',
      'Why Choose us?',
      'The package 4 you',
      'Choose the best service',
      'The best servers',
    ])
  })
})
