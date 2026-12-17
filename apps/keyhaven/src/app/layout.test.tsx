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

  it('exports the page metadata', () => {
    expect(metadata.title).toBe('Keyhaven — Real Estate Template')
    expect(metadata.description).toContain('Keyhaven')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Inter + Playfair Display stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')
    // The reference document smooth-scrolls anchor jumps.
    expect(html).toHaveClass('scroll-smooth')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Inter:')
    expect(stylesheet!.href).toContain('Playfair+Display:')
    expect(stylesheet!.href).toContain('display=swap')
    const preconnects = document.querySelectorAll('link[rel="preconnect"]')
    expect(preconnects.length).toBeGreaterThanOrEqual(2)
    expect(document.querySelector('link[href="https://fonts.gstatic.com"]')).not.toBeNull()
  })
})
