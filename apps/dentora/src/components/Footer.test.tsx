import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the brand, four link columns, contact details, socials, and copyright', () => {
    render(<Footer />)

    expect(screen.getByText('Dentora')).toBeInTheDocument()
    expect(screen.getByText(/Exceptional dental care with a gentle touch/)).toBeInTheDocument()

    for (const column of ['Services', 'Patient Info', 'Clinic', 'Contact Us']) {
      expect(screen.getByRole('heading', { level: 3, name: column })).toBeInTheDocument()
    }

    for (const link of [
      'General Dentistry',
      'Cosmetic Dentistry',
      'Dental Implants',
      'Orthodontics',
      'Insurance',
      'New Patients',
      'Patient Forms',
      'FAQ',
      'About',
      'Our Team',
      'Blog',
      'Contact',
      '789 Dental Way, San Francisco, CA 94102',
      '(555) 234-5678',
      'hello@dentora.com',
    ]) {
      expect(screen.getByRole('link', { name: link })).toBeInTheDocument()
    }

    expect(screen.getByText(/© 2026 Dentora\. All rights reserved\./)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Style Guide' })).toBeInTheDocument()

    for (const social of ['Facebook', 'Instagram', 'X']) {
      expect(screen.getByRole('link', { name: social })).toBeInTheDocument()
    }
    // 1 lucide Smile logo + 3 inline-SVG brand icons.
    expect(document.querySelectorAll('footer svg')).toHaveLength(4)
  })

  it('credits Component Dock with a link to the marketplace', () => {
    render(<Footer />)

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
    expect(screen.getByText(/More templates at/)).toBeInTheDocument()
  })
})
