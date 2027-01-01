import '@testing-library/jest-dom/vitest'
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

  it('exports the Meridian branding as page metadata', () => {
    // Ported from the React twin's index.html <title>/description:
    // static export has no runtime title, so they live here.
    expect(metadata.title).toBe('Meridian — Business Consulting')
    expect(metadata.description).toContain('Meridian')
    expect(metadata.description).toContain('business consulting template')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Poppins + Source Serif Pro stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Poppins')
    expect(stylesheet!.href).toContain('Source+Serif+Pro')
  })
})
