import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the about blurb, navigation links, social links, and copyright', () => {
    render(<Footer />)

    expect(screen.getByRole('heading', { level: 2, name: 'About Makerly' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Navigation Links' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Newsletter' })).toBeInTheDocument()
    for (const label of ['Home', 'Services', 'Projects', 'Team', 'Blog', 'Contact']) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument()
    expect(screen.getByText(/Copyright ©/)).toHaveTextContent(
      `Copyright © ${new Date().getFullYear()} Makerly. All rights reserved.`,
    )
    expect(screen.getByText(/made with/)).toHaveTextContent('♥')
  })

  it('links the Component Dock credit', () => {
    render(<Footer />)

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })

  it('updates the newsletter email field and submits without reloading', async () => {
    const user = userEvent.setup()
    render(<Footer />)

    const input = screen.getByLabelText('Email address')
    await user.type(input, 'hello@makerly.dev')
    expect(input).toHaveValue('hello@makerly.dev')

    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(input).toHaveValue('hello@makerly.dev')
    expect(window.location.pathname).toBe('/')
  })
})
