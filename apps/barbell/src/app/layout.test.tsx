import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import RootLayout, { metadata } from './layout'

describe('RootLayout', () => {
  it('renders children inside body', () => {
    const { container } = render(
      <RootLayout>
        <div>child content</div>
      </RootLayout>,
    )
    expect(container.textContent).toContain('child content')
  })

  it('exports the Barbell branding as page metadata', () => {
    // Ported from the React twin's `document.title = 'Barbell — Gym &
    // CrossFit Template'` effect: static export has no runtime title, so
    // it lives in the metadata export (documented in the spec's port
    // deltas).
    expect(metadata.title).toBe('Barbell — Gym & CrossFit Template')
    expect(metadata.description).toContain('Barbell')
    expect(metadata.description).toContain('CrossFit')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Oswald + PT Sans stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Oswald')
    expect(stylesheet!.href).toContain('PT+Sans')
  })
})
