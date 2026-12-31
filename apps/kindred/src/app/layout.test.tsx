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

  it('exports the Kindred branding as page metadata', () => {
    // Ported from the React twin's index.html <title>/description:
    // static export has no runtime title, so they live here.
    expect(metadata.title).toBe('Kindred — Charity Template')
    expect(metadata.description).toContain('Kindred')
    expect(metadata.description).toContain('charity')
  })

  it('loads the Oswald + Work Sans stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Oswald')
    expect(stylesheet!.href).toContain('Work+Sans')
    expect(stylesheet!.href).toContain('wght@400;500;600;700')
    expect(stylesheet!.href).toContain('wght@300;400;500;600;700')
    expect(stylesheet!.href).toContain('display=swap')
  })
})
