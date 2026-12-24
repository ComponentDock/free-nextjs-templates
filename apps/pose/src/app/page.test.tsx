import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes the nine sections in reference order with header and footer landmarks', () => {
    const { container } = render(<Page />)

    const ids = Array.from(container.querySelectorAll('section')).map((section) => section.id)
    expect(ids).toEqual([
      'home',
      'models',
      'about',
      'services',
      'top-models',
      'blog',
      'testimony',
      'appointment',
      'quote',
    ])
    expect(container.querySelector('header')).toBeInTheDocument()
    expect(container.querySelector('footer')).toBeInTheDocument()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders the hero headline and one footer attribution', () => {
    render(<Page />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Pose')
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
