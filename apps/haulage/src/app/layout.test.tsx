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

  it('exports the Haulage branding as page metadata', () => {
    // Ported from the React twin's index.html <title>/description:
    // static export has no runtime title, so they live here.
    expect(metadata.title).toBe('Haulage — Logistics & Cargo')
    expect(metadata.description).toContain('Haulage')
    expect(metadata.description).toContain('logistics & cargo shipping template')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Oswald + Rubik stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Oswald')
    expect(stylesheet!.href).toContain('Rubik')
  })
})
