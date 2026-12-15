import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders link columns and a copyright line', () => {
    render(<Footer />)
    expect(screen.getByRole('heading', { name: /^About$/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Navigation/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Recent News/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Newsletter/i })).toBeInTheDocument()
    expect(screen.getByText(/© 2026 Mint\. All rights reserved\./)).toBeInTheDocument()
  })

  it('renders social links', () => {
    render(<Footer />)
    expect(screen.getByRole('link', { name: /Facebook/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /X/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Instagram/i })).toBeInTheDocument()
  })

  it('renders the navigation and recent-news links against their anchors', () => {
    render(<Footer />)
    const navigation = screen.getByRole('heading', { name: /Navigation/i }).parentElement!
    const navHrefs = Array.from(navigation.querySelectorAll('ul a')).map((a) =>
      a.getAttribute('href'),
    )
    expect(navHrefs).toEqual(Array(6).fill('#home'))

    const news = screen.getByRole('heading', { name: /Recent News/i }).parentElement!
    const newsHrefs = Array.from(news.querySelectorAll('ul a')).map((a) => a.getAttribute('href'))
    expect(newsHrefs).toEqual(Array(3).fill('#blog'))

    // The footer itself is the contact anchor target.
    expect(screen.getByRole('contentinfo')).toHaveAttribute('id', 'contact')
  })

  it('subscribes and clears the newsletter email', async () => {
    const user = userEvent.setup()
    render(<Footer />)
    const input = screen.getByLabelText(/Email address/i) as HTMLInputElement
    await user.type(input, 'design@example.com')
    expect(input.value).toBe('design@example.com')
    await user.click(screen.getByRole('button', { name: /Subscribe/i }))
    expect(input.value).toBe('')
  })

  it('credits Component Dock', () => {
    render(<Footer />)
    const credit = screen.getByRole('link', { name: /Component Dock/i })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
