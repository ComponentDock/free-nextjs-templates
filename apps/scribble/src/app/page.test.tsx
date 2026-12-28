import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Page from './page'
import { metadata } from './layout'
import { featuredPost, menuCloseLabel, menuOpenLabel, siteName, skipLabel } from '../data'

describe('Page', () => {
  it('sets the document title via the layout metadata', () => {
    expect(metadata.title).toBe('Scribble — Blog Template')
  })

  it('composes the rail, sidebar, blog list, featured image, and footer', () => {
    const { container } = render(<Page />)

    expect(screen.getByRole('link', { name: skipLabel })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
    expect(screen.getByRole('heading', { level: 1, name: siteName })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: featuredPost.title })).toBeInTheDocument()
    expect(container.querySelector('.featured-image')).not.toBeNull()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)

    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('opens and closes the sidebar through the rail toggle', async () => {
    const { container } = render(<Page />)
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: menuOpenLabel }))
    expect(container.querySelector('.sidebar')).toHaveClass('translate-x-0')

    await user.click(screen.getByRole('button', { name: menuCloseLabel }))
    expect(container.querySelector('.sidebar')?.className).toContain(
      '-translate-x-[calc(100%_-_4rem)]',
    )
  })
})
