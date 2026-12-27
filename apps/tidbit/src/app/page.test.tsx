import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the page in the reference section order', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()

    const regions = screen.getAllByRole('region')
    const regionNames = regions.map((region) => {
      const label = region.getAttribute('aria-label')
      if (label) return label
      return region.querySelector('h2')?.textContent ?? ''
    })
    expect(regionNames).toEqual([
      'Featured posts',
      'Recent Posts',
      'Retro layout',
      'Subscribe to our newsletter',
    ])
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)

    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
    expect(shell).toHaveClass('text-body')
  })
})
