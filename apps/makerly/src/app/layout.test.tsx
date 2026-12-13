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

  it('renders the page metadata', () => {
    expect(metadata.title).toBe('Makerly — Creative Agency Landing Template')
    expect(metadata.description).toContain('creative agency landing template')
  })

  it('sets the document language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    // React renders the <html> element itself; jsdom keeps the wrapper div as
    // the RTL container, so look for the element in the rendered tree first
    // and fall back to the document root.
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')
  })

  it('links the Google Fonts stylesheet for Playfair Display and Roboto', () => {
    render(<RootLayout>content</RootLayout>)
    // React 19 hoists <link> elements out of the rendered tree into the
    // document head (same as during SSR), so assert against document.head.
    const stylesheets = document.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')
    const googleFonts = Array.from(stylesheets).find((link) =>
      link.href.includes('fonts.googleapis.com'),
    )
    expect(googleFonts).toBeDefined()
    expect(googleFonts!.href).toContain('Playfair+Display')
    expect(googleFonts!.href).toContain('wght@500;600;700')
    expect(googleFonts!.href).toContain('Roboto')
    expect(googleFonts!.href).toContain('wght@300;400;500;700')
  })

  it('preconnects to both Google Fonts hosts', () => {
    render(<RootLayout>content</RootLayout>)
    const preconnects = Array.from(
      document.head.querySelectorAll<HTMLLinkElement>('link[rel="preconnect"]'),
    )
    const hosts = preconnects.map((link) => new URL(link.href).hostname)
    expect(hosts).toContain('fonts.googleapis.com')

    const gstatic = preconnects.find((link) => new URL(link.href).hostname === 'fonts.gstatic.com')
    expect(gstatic).toBeDefined()
    expect(gstatic!.getAttribute('crossorigin')).toBe('anonymous')
  })
})
