import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SocialLinks } from './SocialLinks'

describe('SocialLinks', () => {
  it('renders the four brand social links as external anchors', () => {
    render(<SocialLinks />)

    expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute(
      'href',
      'https://facebook.com',
    )
    expect(screen.getByRole('link', { name: 'Twitter' })).toHaveAttribute(
      'href',
      'https://twitter.com',
    )
    expect(screen.getByRole('link', { name: 'Dribbble' })).toHaveAttribute(
      'href',
      'https://dribbble.com',
    )
    expect(screen.getByRole('link', { name: 'Behance' })).toHaveAttribute(
      'href',
      'https://behance.net',
    )
  })

  it('paints each brand glyph as an inline SVG', () => {
    const { container } = render(<SocialLinks />)

    const svgs = container.querySelectorAll('svg')
    expect(svgs).toHaveLength(4)
    for (const svg of svgs) {
      expect(svg.querySelector('path')).not.toBeNull()
    }
  })
})
