import { describe, it, expect } from 'vitest'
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
    expect(metadata.title).toBe('Azure — Error Page Template')
    expect(metadata.description).toContain('giant watermark')
  })

  it('links the Google Fonts stylesheet for Maven Pro', () => {
    render(<RootLayout>content</RootLayout>)
    // React 19 hoists <link> elements out of the rendered tree into the
    // document head (same as during SSR), so assert against document.head.
    const stylesheet = document.head.querySelector<HTMLLinkElement>('link[rel="stylesheet"]')
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('fonts.googleapis.com')
    expect(stylesheet!.href).toMatch(/Maven[+%20]Pro/)
    expect(stylesheet!.href).toContain('wght@400;900')
  })
})
