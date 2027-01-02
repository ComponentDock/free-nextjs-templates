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

  it('exports the Forge branding as page metadata', () => {
    // Ported from the React twin's index.html <title>: static export has no
    // runtime title, so it lives here. The twin ships no meta description;
    // the Next metadata export adds one (documented in the spec's port
    // deltas) keeping the twin's copy as the base.
    expect(metadata.title).toBe('Forge — Creative Agency')
    expect(metadata.description).toContain('Forge')
    expect(metadata.description).toContain('creative agency')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Raleway stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Raleway')
  })
})
