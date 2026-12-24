import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes every section in the main landmark', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: /We believe that love is/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'We make any idea and wish come true' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'We arrange the perfect weddings' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Your memories' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Get ready with us' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Feedback from our happy couples' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Wedding stories' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Subscribe for the updates!' })).toBeInTheDocument()
  })

  it('renders the footer office block and copyright strip', () => {
    render(<Page />)
    const footer = screen.getByRole('contentinfo')
    expect(screen.getByText(/785 15h Street/i)).toBeInTheDocument()
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument()
    expect(footer).toBeInTheDocument()
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
