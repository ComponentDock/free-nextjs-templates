import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Page from './page'
import {
  latestHeading,
  menuCloseLabel,
  menuOpenLabel,
  popularHeading,
  siteName,
  skipLabel,
} from '../data'

describe('Page', () => {
  it('renders all page sections with landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: siteName })).toBeInTheDocument()
    expect(screen.getByText(latestHeading)).toBeInTheDocument()
    expect(screen.getByText(popularHeading)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: skipLabel })).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })

  it('offers a skip link to the main landmark', () => {
    render(<Page />)
    const skip = screen.getByRole('link', { name: skipLabel })
    expect(skip).toHaveAttribute('href', '#main')
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('opens and closes the mobile navigation via the hamburger', async () => {
    const user = userEvent.setup()
    render(<Page />)
    const toggle = screen.getByRole('button', { name: menuOpenLabel })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    await user.click(toggle)
    expect(screen.getByRole('button', { name: menuCloseLabel })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    // The mobile collapse adds a second copy of the dropdown children.
    expect(screen.getAllByRole('link', { name: 'Asia' })).toHaveLength(2)

    await user.click(screen.getByRole('button', { name: menuCloseLabel }))
    expect(screen.getByRole('button', { name: menuOpenLabel })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(screen.getAllByRole('link', { name: 'Asia' })).toHaveLength(1)
  })
})
