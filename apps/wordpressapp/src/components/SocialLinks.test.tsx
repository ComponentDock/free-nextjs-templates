import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SocialLinks } from './SocialLinks'

describe('SocialLinks', () => {
  it('renders the three brand social links as external anchors', () => {
    render(<SocialLinks />)

    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com',
    )
    expect(screen.getByRole('link', { name: 'X' })).toHaveAttribute('href', 'https://x.com')
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com',
    )
  })

  it('paints each brand glyph as an inline SVG', () => {
    const { container } = render(<SocialLinks />)

    const svgs = container.querySelectorAll('svg')
    expect(svgs).toHaveLength(3)
    for (const svg of svgs) {
      expect(svg.querySelector('path')).not.toBeNull()
    }
  })
})
