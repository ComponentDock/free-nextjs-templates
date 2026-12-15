import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Services } from './Services'

describe('Services', () => {
  it('renders the heading and three service cards', () => {
    render(<Services />)
    expect(screen.getByRole('heading', { name: /What We Do/i })).toBeInTheDocument()
    for (const title of [
      'Commercial Architecture Design',
      'Residential Architecture Design',
      'Architecture Design',
    ]) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
  })

  it('gives every card a blurb', () => {
    render(<Services />)
    expect(
      screen.getByText(
        /Offices, retail and mixed-use buildings planned around flow and daylight\./,
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /Homes that balance privacy, comfort, and curb appeal from the first sketch\./,
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /Full design guidance — concept, detailing, and construction documentation\./,
      ),
    ).toBeInTheDocument()
  })
})
