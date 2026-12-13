import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialLinks } from './SocialLinks'

describe('SocialLinks', () => {
  it('renders the three brand-icon social links', () => {
    render(<SocialLinks />)

    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'X' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
  })

  it('uses the inverted style when the inverted prop is set', () => {
    render(<SocialLinks inverted />)

    const link = screen.getByRole('link', { name: 'GitHub' })
    expect(link.className).toContain('bg-primary-600')
  })
})
