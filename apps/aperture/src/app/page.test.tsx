import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { heroHeading, skipLabel } from '../data'

describe('Page', () => {
  it('composes the navbar, main sections, and footer in landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the hero heading and the gallery filter bar', () => {
    render(<Page />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(heroHeading)
    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument()
  })

  it('offers a skip link to the main landmark', () => {
    render(<Page />)
    const skip = screen.getByRole('link', { name: skipLabel })
    expect(skip).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main').id).toBe('main')
  })
})
