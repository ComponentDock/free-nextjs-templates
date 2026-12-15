import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders link columns and a copyright line', () => {
    render(<Footer />)
    expect(screen.getByRole('heading', { name: /Company/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Navigations/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Quick Menu/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Europe/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /USA/i })).toBeInTheDocument()
    expect(screen.getByText(/All Rights Reserved/i)).toBeInTheDocument()
  })

  it('renders social links that resolve to in-page anchors', () => {
    render(<Footer />)
    for (const name of ['Facebook', 'X', 'LinkedIn', 'Instagram']) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', '#home')
    }
  })

  it('renders the Navigations links against the section anchors', () => {
    render(<Footer />)
    const navColumn = screen.getByRole('heading', { name: /Navigations/i }).parentElement!
    const hrefs = Array.from(navColumn.querySelectorAll('a')).map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(['#home', '#about', '#services', '#projects', '#news', '#contact'])
    // The footer itself is the contact anchor target.
    expect(screen.getByRole('contentinfo')).toHaveAttribute('id', 'contact')
  })

  it('credits Component Dock', () => {
    render(<Footer />)
    const credit = screen.getByRole('link', { name: /Component Dock/i })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
