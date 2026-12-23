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
    expect(metadata.title).toBe('Allure — Model Agency')
    expect(metadata.description).toContain('Allure')
    expect(metadata.description).toContain('model agency template')
  })

  it('sets the language', () => {
    render(<RootLayout>content</RootLayout>)
    const html = document.documentElement
    expect(html.getAttribute('lang')).toBe('en')
  })
})
