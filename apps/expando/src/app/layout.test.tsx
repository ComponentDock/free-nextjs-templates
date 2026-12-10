import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import RootLayout, { metadata } from './layout'

describe('RootLayout', () => {
  it('renders children inside body', () => {
    render(
      <RootLayout>
        <div>child content</div>
      </RootLayout>,
    )
    expect(screen.getByText('child content')).toBeInTheDocument()
  })

  it('renders the page metadata', () => {
    expect(metadata.title).toBe('Expanda — Dashboard & Accordion')
    expect(metadata.description).toContain('dashboard and settings accordion template')
  })

  it('loads the Inter font stylesheet', () => {
    render(
      <RootLayout>
        <p>body</p>
      </RootLayout>,
    )
    const fontLink = document.querySelector('link[rel="stylesheet"][href*="fonts.googleapis.com"]')
    expect(fontLink).not.toBeNull()
    expect(fontLink?.getAttribute('href')).toContain('family=Inter')
  })
})
