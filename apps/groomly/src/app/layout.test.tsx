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
    expect(metadata.title).toBe('Groomly — Pet Grooming & Boarding Website Template')
    expect(metadata.description).toContain('pet grooming and boarding website template')
  })

  it('links the Google Fonts stylesheet for Poppins and Lora', () => {
    render(<RootLayout>content</RootLayout>)
    // React 19 hoists <link> elements out of the rendered tree into the
    // document head (same as during SSR), so assert against document.head.
    const stylesheet = document.head.querySelector<HTMLLinkElement>('link[rel="stylesheet"]')
    expect(stylesheet).not.toBeNull()
    expect(stylesheet!.href).toContain('fonts.googleapis.com')
    expect(stylesheet!.href).toContain('Poppins')
    expect(stylesheet!.href).toContain('wght@300;400;500;600;700')
    expect(stylesheet!.href).toContain('Lora')
    expect(stylesheet!.href).toContain('wght@400;500;600;700')
  })
})
