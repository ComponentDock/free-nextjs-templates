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
    expect(metadata.title).toBe('Vows — Wedding Planner Template')
    expect(metadata.description).toContain('Vows')
    expect(metadata.description).toContain('wedding')
  })

  it('loads the Playfair Display and Lora stylesheets and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')
    expect(html).toHaveClass('scroll-smooth')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Playfair+Display:')
    expect(stylesheet!.href).toContain('Lora:')
    expect(stylesheet!.href).toContain('display=swap')
    const preconnects = document.querySelectorAll('link[rel="preconnect"]')
    expect(preconnects.length).toBeGreaterThanOrEqual(2)
    expect(document.querySelector('link[href="https://fonts.gstatic.com"]')).not.toBeNull()
  })

  it('bootstraps a persisted dark theme before hydration', () => {
    render(<RootLayout>content</RootLayout>)

    const script = Array.from(document.querySelectorAll('script')).find(
      (el) => !el.hasAttribute('src'),
    )
    expect(script).toBeDefined()
    expect(script!.textContent).toContain("localStorage.getItem('vows-theme')")
    expect(script!.textContent).toContain("classList.add('dark')")
  })
})
