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
    expect(metadata.title).toBe('Ticker — Trading Education Template')
    expect(metadata.description).toContain('Ticker')
    expect(metadata.description).toContain('trading education')
  })

  it('loads the Sora, Inter and JetBrains Mono stylesheets and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Sora:')
    expect(stylesheet!.href).toContain('Inter:')
    expect(stylesheet!.href).toContain('JetBrains+Mono:')
    expect(stylesheet!.href).toContain('display=swap')
    const preconnects = document.querySelectorAll('link[rel="preconnect"]')
    expect(preconnects.length).toBeGreaterThanOrEqual(2)
    expect(document.querySelector('link[href="https://fonts.gstatic.com"]')).not.toBeNull()
  })

  it('carries the pre-hydration dark-mode bootstrap script', () => {
    render(<RootLayout>content</RootLayout>)

    const script = Array.from(document.querySelectorAll('script')).find(
      (el) => !el.hasAttribute('src') && (el.textContent ?? '').includes('ticker-theme'),
    )
    expect(script).toBeDefined()
    // Dark is the default; a persisted "light" choice strips the class.
    expect(script!.textContent).toContain("getItem('ticker-theme')")
    expect(script!.textContent).toContain("classList.toggle('dark'")
  })
})
