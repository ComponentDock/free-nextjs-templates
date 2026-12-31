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

  it('exports the Vantage branding as page metadata', () => {
    // Ported from the React twin's index.html <title>/description:
    // static export has no runtime title, so they live here.
    expect(metadata.title).toBe('Vantage — Business & Finance')
    expect(metadata.description).toContain('Vantage')
    expect(metadata.description).toContain('business & finance landing template')
  })

  it('loads the Roboto + Poppins stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Roboto:400,500,700')
    expect(stylesheet!.href).toContain('Poppins:600')
  })
})
