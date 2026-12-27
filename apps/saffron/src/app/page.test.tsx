import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { creditLabel, heroSlides, posts, siteName, skipLabel } from '../data'

describe('Page', () => {
  it('composes the header, hero, blog list, sidebar, instagram strip and footer', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: heroSlides[0]!.headline }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(posts.length + 4)
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('exposes a skip link to the main region', () => {
    render(<Page />)
    const skip = screen.getByRole('link', { name: skipLabel })
    expect(skip).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })

  it('provides one page level heading that names the template', () => {
    render(<Page />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent(siteName)
    expect(heading).toHaveClass('sr-only')
  })

  it('keeps the Component Dock credit in the footer', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: creditLabel })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('carries the id="top" anchor target and the labelled sidebar region', () => {
    render(<Page />)
    expect(document.getElementById('top')).not.toBeNull()
    expect(screen.getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument()
  })
})
