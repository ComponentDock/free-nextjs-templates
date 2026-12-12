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
    expect(metadata.title).toBe('Velocity — App & SaaS Landing Page Template')
    expect(metadata.description).toContain('app & SaaS landing page')
  })

  it('links the Google Fonts stylesheet for Poppins and Roboto', () => {
    render(<RootLayout>content</RootLayout>)
    // React 19 hoists <link> elements out of the rendered tree into the
    // document head (same as during SSR), so assert against document.head.
    const stylesheets = document.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')
    const googleFonts = Array.from(stylesheets).find((link) =>
      link.href.includes('fonts.googleapis.com'),
    )
    expect(googleFonts).toBeDefined()
    expect(googleFonts!.href).toContain('Poppins')
    expect(googleFonts!.href).toContain('Roboto')
    expect(googleFonts!.href).toContain('wght@300;400;500;600;700;800')
  })
})
