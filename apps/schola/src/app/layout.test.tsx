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
    expect(metadata.title).toBe('Schola — Education Landing Template')
    expect(metadata.description).toContain('Schola')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the DM Sans + Space Grotesk stylesheets and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('DM+Sans:wght@400;500;600;700')
    expect(stylesheet!.href).toContain('Space+Grotesk:wght@500;600;700')
    expect(stylesheet!.href).toContain('display=swap')
    const preconnects = document.querySelectorAll('link[rel="preconnect"]')
    expect(preconnects.length).toBeGreaterThanOrEqual(2)
    expect(document.querySelector('link[href="https://fonts.gstatic.com"]')).not.toBeNull()
  })
})
