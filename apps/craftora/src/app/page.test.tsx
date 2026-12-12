import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the top bar, navbar, all sections, and footer with the correct landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '+1 292 3293 4238' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/We Are Expert in/)
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Welcome To Craftora An Awward Winning Web Agency',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Our Values' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Featured Projects' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Testimonials' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Blog' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: "Hire Us & Let's Get Started" })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
