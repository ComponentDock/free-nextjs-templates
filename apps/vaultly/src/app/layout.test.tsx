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
    expect(metadata.title).toBe('Vaultly — AI Financial Advisor')
    expect(metadata.description).toContain('Vaultly')
    expect(metadata.description).toContain('AI financial advisor landing template')
  })

  it('loads the Google Fonts stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Plus+Jakarta+Sans')
    expect(stylesheet!.href).toContain('Inter:')
    expect(stylesheet!.href).toContain('JetBrains+Mono')
    expect(stylesheet!.href).toContain('display=swap')
    expect(document.querySelectorAll('link[rel="preconnect"]').length).toBeGreaterThanOrEqual(2)
    expect(document.querySelector('link[href="https://fonts.gstatic.com"]')).not.toBeNull()
  })

  it('ships the pre-hydration dark-mode bootstrap script', () => {
    render(<RootLayout>content</RootLayout>)
    const script = Array.from(document.querySelectorAll('script')).find((element) =>
      element.textContent?.includes("localStorage.getItem('theme')"),
    )
    expect(script).toBeDefined()
    expect(script!.textContent).toContain("classList.add('dark')")
  })
})
