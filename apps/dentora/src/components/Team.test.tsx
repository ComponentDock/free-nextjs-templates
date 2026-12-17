import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Team } from './Team'

describe('Team', () => {
  it('renders the heading and the three dentist cards', () => {
    render(<Team />)

    expect(screen.getByText('Our Team')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Meet Our Dentists' })).toBeInTheDocument()

    const dentists: [string, string, string][] = [
      ['Dr. Sarah Mitchell', 'Lead Dentist, DDS', 'UCSF School of Dentistry'],
      ['Dr. James Park', 'Cosmetic Dentist, DMD', 'Columbia University CDM'],
      ['Dr. Maria Santos', 'Orthodontist, DDS, MS', 'Columbia University CDM'],
    ]
    for (const [name, role, education] of dentists) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument()
      expect(screen.getByText(role)).toBeInTheDocument()
      // Dr. Park and Dr. Santos share the same school, so this matches 1 or 2.
      expect(screen.getAllByText(education).length).toBeGreaterThanOrEqual(1)
    }

    expect(screen.getByText(/gentle, patient-centered care/)).toBeInTheDocument()
    expect(screen.getByText(/latest techniques/)).toBeInTheDocument()

    const portraits = screen.getAllByRole('img')
    expect(portraits.map((img) => img.getAttribute('src'))).toEqual([
      'https://picsum.photos/seed/dentora-2/600/800',
      'https://picsum.photos/seed/dentora-3/600/800',
      'https://picsum.photos/seed/dentora-4/600/800',
    ])
  })
})
