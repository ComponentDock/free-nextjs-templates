import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Page from './page'

describe('Page', () => {
  it('composes the skip link, header, sections and footer in their landmarks', () => {
    const { container } = render(<Page />)
    expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
      'href',
      '#main',
    )

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Pulp' })).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1, name: 'Pulp' })).toBeInTheDocument()
    expect(within(main).getAllByRole('article')).toHaveLength(11)

    const contentinfo = container.querySelector('footer#contact')
    expect(contentinfo).not.toBeNull()
    expect(
      within(contentinfo as HTMLElement).getByRole('heading', { name: 'Recent Blog' }),
    ).toBeInTheDocument()
  })

  it('renders the sections in the reference order', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const sections = Array.from(main.querySelectorAll('section'))
    expect(sections.map((section) => section.id)).toEqual(['home', 'editorial'])
  })

  it('opens the fullscreen menu from the header and closes it via the close control', async () => {
    const user = userEvent.setup()
    render(<Page />)

    expect(document.querySelector('[data-state="closed"]')).not.toBeNull()

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    expect(document.querySelector('[data-state="open"]')).not.toBeNull()
    expect(screen.getByRole('navigation', { name: 'Overlay' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(document.querySelector('[data-state="open"]')).toBeNull()
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })
})
