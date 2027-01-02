import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  // Ported from the React twin's App.test.tsx — the `document.title`
  // assertion moves to layout.test.tsx (static export has no runtime
  // title; it lives in the metadata export).
  it('composes every section in the main landmark', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'What is Crossfit?' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Book Your First Class' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Join Our Gym Today' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Lifestyle & Diet' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Come & Train With Us' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Crossfit' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'WOD' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Kids & Teens' })).toBeInTheDocument()
  })
})
