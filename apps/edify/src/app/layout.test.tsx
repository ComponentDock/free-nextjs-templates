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

  it('exports the Edify branding as page metadata', () => {
    // Ported from the React twin's index.html <title>/<meta name="description">:
    // static export has no runtime title, so they live here. The description
    // keeps the twin's copy with the one recorded delta "built with React"
    // → "built with Next.js".
    expect(metadata.title).toBe('Edify — Online Learning Platform')
    expect(metadata.description).toContain('Edify')
    expect(metadata.description).toContain('online learning template')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Josefin Sans + Mulish stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Josefin+Sans')
    expect(stylesheet!.href).toContain('Mulish')
  })
})
