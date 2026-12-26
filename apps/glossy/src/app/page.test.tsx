import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import Page from './page'
import {
  editorsPickTitle,
  fashionNewsTitle,
  featuredLarge,
  siteName,
  travelNewsTitle,
} from '../data'

describe('Page', () => {
  afterEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('composes all sections in landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Featured posts' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: editorsPickTitle })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: travelNewsTitle })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: fashionNewsTitle })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: featuredLarge.title })).toBeInTheDocument()
  })

  it('renders the header cluster: logo, nav, dark toggle', async () => {
    const user = userEvent.setup()
    render(<Page />)
    expect(screen.getAllByRole('link', { name: siteName }).length).toBeGreaterThan(0)
    await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
