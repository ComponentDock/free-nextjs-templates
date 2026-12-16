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
    expect(metadata.title).toBe('Cantilever — Architecture Template')
    expect(metadata.description).toContain('architecture')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Roboto and Heebo stylesheets and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Roboto:wght@300;400;500;700')
    expect(stylesheet!.href).toContain('Heebo:wght@400;500;700')
    expect(stylesheet!.href).toContain('display=swap')

    const preconnects = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="preconnect"][href^="https://fonts."]',
    )
    expect(preconnects.length).toBeGreaterThanOrEqual(2)
  })
})
