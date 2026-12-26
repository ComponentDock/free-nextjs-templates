import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Page from './page'
import {
  breakingLabel,
  dropdownPages,
  navItems,
  openMenuLabel,
  newsletterError,
  subscribeLabel,
} from '../data'

describe('Page', () => {
  it('composes the header, main and footer landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders key sections end to end', () => {
    render(<Page />)
    expect(screen.getByRole('heading', { name: 'TODAY FEATURED' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'POLITICS' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'SPORT' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'NEWSLETTER' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'READ MORE' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: breakingLabel })).toBeInTheDocument()
  })

  it('exposes the nav with its dropdown pages and mobile menu', async () => {
    const user = userEvent.setup()
    render(<Page />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(nav).toHaveClass('bg-nav')
    for (const item of navItems) {
      expect(screen.getAllByRole('link', { name: item }).length).toBeGreaterThan(0)
    }
    expect(screen.getAllByRole('link', { name: dropdownPages[0] })).toHaveLength(navItems.length)

    const toggle = screen.getByRole('button', { name: openMenuLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
  })

  it('reports an invalid newsletter submission via role=alert', async () => {
    const user = userEvent.setup()
    render(<Page />)
    await user.type(screen.getByLabelText('Email address'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))
    expect(screen.getByRole('alert')).toHaveTextContent(newsletterError)
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
