import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { ErrorSection } from './ErrorSection'

// jsdom's CSSOM serializes inline text-shadow colors as rgb(); accept either
// the hex form used in the source or the normalized rgb() form.
const OUTLINE_GRAY = /#c9c9c9|rgb\(201, 201, 201\)/
const AMBER = /#ffab00|rgb\(255, 171, 0\)/
const ORANGE_GLOW = /#ff8700|rgb\(255, 135, 0\)/

describe('ErrorSection', () => {
  it('renders the neon-outline 404 display, description, and home page link', () => {
    render(<ErrorSection />)

    const display = screen.getByRole('heading', { level: 1 })
    expect(display.textContent).toBe('404')
    expect(display.style.textShadow).toMatch(OUTLINE_GRAY)

    const zero = within(display).getByText('0')
    expect(zero.tagName).toBe('SPAN')
    expect(zero.style.textShadow).toMatch(AMBER)
    expect(zero.style.textShadow).toMatch(ORANGE_GLOW)

    expect(screen.getByText(/might have been removed/i)).toBeInTheDocument()

    const homeLink = screen.getByRole('link', { name: 'home page' })
    expect(homeLink).toHaveAttribute('href', '/')
    expect(homeLink).toHaveClass('border-2', 'text-mist')
    expect(homeLink).toHaveClass('hover:text-brand')
  })
})
