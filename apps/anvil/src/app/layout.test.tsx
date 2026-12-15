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
    expect(metadata.title).toBe('Anvil — Industrial & Technical Solutions Template')
    expect(metadata.description).toContain('industrial and technical solutions')
    expect(metadata.description).toContain('Next.js')
  })

  it('loads the Nunito Sans and Roboto Mono stylesheets and sets the language', () => {
    const { container } = render(<RootLayout>content</RootLayout>)
    const html = container.querySelector('html') ?? document.documentElement
    expect(html.getAttribute('lang')).toBe('en')

    // React 19 hoists <link> metadata tags out of the render container into
    // document.head, so search the document rather than the container.
    const stylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com/css2"]',
    )
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('Nunito+Sans:wght@300;400;600;700;900')
    expect(stylesheet!.href).toContain('Roboto+Mono:wght@400;500')
    expect(stylesheet!.href).toContain('display=swap')
  })
})
