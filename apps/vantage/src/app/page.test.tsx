import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('composes all sections in the original order inside the main landmark', () => {
    const { container } = render(<Page />)

    const sections = Array.from(container.querySelectorAll('main > *')).map((element) =>
      element.getAttribute('id'),
    )
    expect(sections).toEqual(['home', 'services', 'features', 'portfolio', 'contact', 'blog'])

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 1, name: 'We Combine Business with Finance' }),
    ).toBeInTheDocument()
  })
})
