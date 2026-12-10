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
    expect(metadata.title).toBe('Orbit — Error Page Template')
    expect(metadata.description).toContain('404')
  })
})
