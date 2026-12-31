import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('composes the header, hero slider, and footer in their landmarks', () => {
    render(<Page />)
    const banner = screen.getByRole('banner')
    expect(
      within(banner).getByText(
        (_, element) => element?.tagName === 'P' && element.textContent === 'Framely',
      ),
    ).toBeInTheDocument()
    expect(within(banner).getByRole('link', { name: /home/i })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 })).toBeInTheDocument()
    expect(within(main).getByText('Photography')).toBeInTheDocument()

    const contentinfo = screen.getByRole('contentinfo')
    expect(within(contentinfo).getByText(/all rights reserved/i)).toBeInTheDocument()
  })
})
