import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the newsletter, quick links, and a copyright line', () => {
    render(<Footer />)
    expect(screen.getByRole('heading', { name: 'Newsletter' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /hello@rafter.studio/ })).toHaveAttribute(
      'href',
      'mailto:hello@rafter.studio',
    )
    expect(screen.getByRole('navigation', { name: 'Quick links' })).toBeInTheDocument()
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('renders social links with accessible labels', () => {
    render(<Footer />)
    for (const label of ['X', 'Facebook', 'LinkedIn', 'Instagram']) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href')
    }
  })

  it('links every quick link to an in-page anchor', () => {
    render(<Footer />)
    const nav = screen.getByRole('navigation', { name: 'Quick links' })
    const expected = ['Home', 'About', 'Projects', 'Blog', 'Contact']
    const links = nav.querySelectorAll('a')
    expect(links).toHaveLength(expected.length)
    links.forEach((link, index) => {
      expect(link.getAttribute('href')).toBe(`#${expected[index]!.toLowerCase()}`)
    })
  })
})
