import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Team } from './Team'

describe('Team', () => {
  it('renders the heading and the member cards with names and roles', () => {
    render(<Team />)

    expect(
      screen.getByRole('heading', { level: 2, name: 'Our Interactive Team Mates' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Randy Weaver' })).toBeInTheDocument()
    expect(screen.getByText('Senior Barrister at law')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Marvel Maison' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Diana Cole' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Ethan Marsh' })).toBeInTheDocument()
    expect(screen.getByText('Lead Developer')).toBeInTheDocument()
  })

  it('renders four social tiles per member, opening in a new tab', () => {
    render(<Team />)

    for (const name of ['Facebook', 'X', 'Instagram', 'LinkedIn']) {
      const links = screen.getAllByRole('link', { name })
      expect(links).toHaveLength(4)
      for (const link of links) {
        expect(link).toHaveAttribute('target', '_blank')
        expect(link).toHaveAttribute('rel', 'noreferrer')
      }
    }
  })
})
