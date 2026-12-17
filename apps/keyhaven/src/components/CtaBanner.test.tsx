import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CtaBanner } from './CtaBanner'

describe('CtaBanner', () => {
  it('shows the serif headline, sub-paragraph and two call-to-action buttons', () => {
    render(<CtaBanner />)
    expect(
      screen.getByRole('heading', { name: 'Ready to Find Your Dream Home?' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Our team of experts is ready to help you navigate the market/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Browse Properties/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Contact Us/i })).toBeInTheDocument()
  })

  it('paints the subtle 20px grid-pattern overlay behind the copy', () => {
    const { container } = render(<CtaBanner />)
    const overlay = container.querySelector<HTMLElement>('[aria-hidden="true"]')
    expect(overlay).not.toBeNull()
    expect(overlay!.style.backgroundSize).toBe('20px 20px')
    expect(overlay!.style.backgroundImage).toContain('linear-gradient')
  })
})
