import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes every section in the main landmark', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { name: /Inspiration For Joyful Living/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Why You Should Go To Yoga' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Choose Your Level & Focus' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Membership Cards' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Successful Stories' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Recent Posts' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'See the latest photos' })).toBeInTheDocument()
  })

  it('renders the footer address and copyright strip', () => {
    render(<Page />)
    expect(screen.getByText(/203 Fake St\. Mountain View/i)).toBeInTheDocument()
    expect(screen.getByText(/All rights reserved/i)).toBeInTheDocument()
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
