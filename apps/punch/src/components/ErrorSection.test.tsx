import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ErrorSection } from './ErrorSection'

describe('ErrorSection', () => {
  it('renders the giant light-weight Oops display as the level-1 heading', () => {
    render(<ErrorSection />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.textContent).toMatch(/^Oops!$/)
    expect(heading.tagName).toBe('H1')
    expect(heading.className).toContain('text-[236px]')
    expect(heading.className).toContain('font-extralight')
    expect(heading.className).toContain('uppercase')
    expect(heading.className).toContain('text-ink')
  })

  it('renders the 404 pill label overlapping the bottom of the display block', () => {
    render(<ErrorSection />)

    const label = screen.getByRole('heading', { level: 2 })
    expect(label.textContent).toMatch(/404 - The Page can't be found/i)
    expect(label.className).toContain('bg-white')
    expect(label.className).toContain('absolute')
    expect(label.className).toContain('bottom-0')
    expect(label.className).toContain('uppercase')
  })

  it('renders the brand CTA link to the page root', () => {
    render(<ErrorSection />)

    const cta = screen.getByRole('link', { name: /go to homepage/i })
    expect(cta).toHaveAttribute('href', '/')
    expect(cta.className).toContain('bg-brand')
    expect(cta.className).toContain('uppercase')
  })
})
