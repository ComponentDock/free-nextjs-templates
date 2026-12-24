import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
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
    expect(metadata.title).toBe('Wedlock — Wedding & Event Planner')
    expect(metadata.description).toContain('Wedlock')
    expect(metadata.description).toContain('wedding & event planner template')
  })

  it('loads the DM Sans + Playfair Display Google Fonts stylesheet and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet?.getAttribute('href')).toContain('DM+Sans')
    expect(stylesheet?.getAttribute('href')).toContain('Playfair+Display')
    expect(stylesheet?.getAttribute('href')).toContain('display=swap')
  })
})
