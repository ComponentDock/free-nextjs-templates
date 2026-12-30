import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('renders all sections in the twin order (1:1)', () => {
    const { container } = render(<Page />)

    const sections = container.querySelectorAll('main section')
    expect(sections).toHaveLength(8)
    expect(sections[0]?.getAttribute('id')).toBe('home')
    expect(sections[1]?.getAttribute('aria-label')).toBe('Services')
    expect(sections[2]?.getAttribute('id')).toBe('about')
    expect(sections[3]?.getAttribute('id')).toBe('causes')
    expect(sections[4]?.getAttribute('aria-label')).toBe('Volunteer call to action')
    expect(sections[5]?.getAttribute('id')).toBe('event')
    expect(sections[6]?.getAttribute('id')).toBe('blog')
    expect(sections[7]?.getAttribute('aria-label')).toBe('Clients')

    // Header nav above main, footer below it.
    expect(container.querySelector('header')).not.toBeNull()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the hero headline and Start Donation CTA', () => {
    render(<Page />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Help the Children in Need' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start Donation' })).toHaveAttribute('href', '#causes')
  })

  it('renders the causes, events, blog and clients sections', () => {
    render(<Page />)

    expect(screen.getByRole('heading', { level: 2, name: 'Our Causes' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Read More' }).length).toBeGreaterThanOrEqual(4)
    expect(screen.getByRole('heading', { level: 2, name: 'Upcoming Event' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Blog Post' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Who Donated to Us' })).toBeInTheDocument()
  })
})
