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

  it('renders the page metadata', () => {
    expect(metadata.title).toBe('Houndly — Dog Care Website Template')
    expect(metadata.description).toContain('dog-care website template')
  })

  it('links the Google Fonts stylesheet for Open Sans and Vollkorn', () => {
    render(<RootLayout>content</RootLayout>)
    // React 19 hoists <link> elements out of the rendered tree into the
    // document head (same as during SSR), so assert against document.head.
    const stylesheet = document.head.querySelector<HTMLLinkElement>('link[rel="stylesheet"]')
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('fonts.googleapis.com')
    expect(stylesheet!.href).toContain('Open+Sans')
    expect(stylesheet!.href).toContain('wght@300;400;600;700;800')
    expect(stylesheet!.href).toContain('Vollkorn')
    expect(stylesheet!.href).toContain('ital@0;1')
  })
})
