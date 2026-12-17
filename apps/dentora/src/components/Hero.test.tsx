import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renders the badge, level-1 headline, blurb, CTAs, stats, and office image', () => {
    render(<Hero />)

    expect(screen.getByText('Now Accepting New Patients')).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent(/Your Smile Deserves/)
    expect(heading).toHaveTextContent(/the Best Care/)

    expect(screen.getByText(/Experience modern, gentle dental care/)).toBeInTheDocument()

    expect(screen.getByRole('link', { name: /Book Appointment/ })).toHaveAttribute(
      'href',
      '#contact',
    )
    expect(screen.getByRole('link', { name: /Call \(555\) 234-5678/ })).toHaveAttribute(
      'href',
      'tel:5552345678',
    )

    expect(screen.getByText('Years Experience')).toBeInTheDocument()
    expect(screen.getByText('15+')).toBeInTheDocument()
    expect(screen.getByText('Happy Patients')).toBeInTheDocument()
    expect(screen.getByText('10,000+')).toBeInTheDocument()
    expect(screen.getByText('Star Rating')).toBeInTheDocument()
    expect(screen.getByText('4.9★')).toBeInTheDocument()
    expect(screen.getByText('Appointments')).toBeInTheDocument()
    expect(screen.getByText('Same-Day')).toBeInTheDocument()

    const image = screen.getByRole('img')
    expect(image).toHaveAttribute('src', 'https://picsum.photos/seed/dentora-1/1200/600')
    expect(image).toHaveAttribute('loading', 'lazy')
  })
})
