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
    expect(metadata.title).toBe('Medora — Medical Clinic Template')
    expect(metadata.description).toContain('Medora')
    expect(metadata.description).toContain('medical clinic website template')
  })

  it('sets the language', () => {
    render(<RootLayout>content</RootLayout>)
    const html = document.documentElement
    expect(html.getAttribute('lang')).toBe('en')
  })
})
