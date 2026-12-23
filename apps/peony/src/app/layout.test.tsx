import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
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

  it('exports the page metadata', () => {
    expect(metadata.title).toBe('Peony — Beauty Salon Template')
    expect(metadata.description).toContain('Peony')
    expect(metadata.description).toContain('beauty salon template')
  })

  it('loads the Google Fonts stylesheet (Pacifico, Playfair Display, Work Sans) and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Pacifico')
    expect(stylesheet!.href).toContain('Playfair+Display')
    expect(stylesheet!.href).toContain('Work+Sans')
    expect(stylesheet!.href).toContain('display=swap')
    expect(document.querySelectorAll('link[rel="preconnect"]').length).toBeGreaterThanOrEqual(2)
    expect(document.querySelector('link[href="https://fonts.gstatic.com"]')).not.toBeNull()
  })
})
