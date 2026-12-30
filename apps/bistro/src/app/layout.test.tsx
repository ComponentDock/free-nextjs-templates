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

  it('exports the Bistro branding as page metadata', () => {
    // Ported from the React twin's index.html <title>/description:
    // static export has no runtime title effect, so they live here.
    expect(metadata.title).toBe('Bistro — Restaurant Template')
    expect(metadata.description).toContain('Bistro')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Josefin Sans + Poppins stylesheets and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Josefin+Sans')
    expect(stylesheet!.href).toContain('wght@300;400;500;600;700')
    expect(stylesheet!.href).toContain('Poppins')
    expect(stylesheet!.href).toContain('display=swap')
  })
})
