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

  it('exports the Dwell branding as page metadata', () => {
    // Ported from the React twin's index.html <title>/description:
    // static export has no runtime title effect, so they live here.
    expect(metadata.title).toBe('Dwell — Apartment & Real Estate Template')
    expect(metadata.description).toContain('Dwell')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Oswald + Nunito Sans stylesheets and sets the language', () => {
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
    expect(stylesheet!.href).toContain('wght@400;500;700')
    expect(stylesheet!.href).toContain('Nunito+Sans')
    expect(stylesheet!.href).toContain('display=swap')
  })
})
