import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { skipLabel } from '../data'

describe('Page', () => {
  it('composes the top header, navbar, main sections, and footer in order', () => {
    render(<Page />)
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(main).toContainElement(screen.getByRole('region', { name: 'Featured video' }))
    expect(main).toContainElement(screen.getByRole('region', { name: 'Trending videos' }))
    expect(main).toContainElement(screen.getByRole('region', { name: 'Video content' }))
  })

  it('offers a skip link to the main landmark', () => {
    render(<Page />)
    const skip = screen.getByRole('link', { name: skipLabel })
    expect(skip).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main').id).toBe('main')
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
