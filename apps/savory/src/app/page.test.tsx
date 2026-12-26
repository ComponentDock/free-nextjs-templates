import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the top bar, navbar, every section and the footer in their landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()

    const main = screen.getByRole('main')
    expect(
      within(main).getByRole('region', { name: 'Featured posts carousel' }),
    ).toBeInTheDocument()
    expect(within(main).getByRole('region', { name: 'Recipe categories' })).toBeInTheDocument()
    expect(within(main).getByRole('region', { name: 'Featured recipes' })).toBeInTheDocument()
    expect(within(main).getByRole('region', { name: 'Latest posts' })).toBeInTheDocument()
    expect(within(main).getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument()
    expect(within(main).getByRole('region', { name: 'Instagram feed' })).toBeInTheDocument()

    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    // Every section renders real content. Titles that also appear in the
    // trending panel or recent-posts widget are asserted with getAllByText.
    expect(screen.getAllByText('Chicken Salad').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Healthy Food').length).toBeGreaterThan(0)
    expect(screen.getByText('Organic Cuisine')).toBeInTheDocument()
    expect(screen.getByText('Vegetarian Food')).toBeInTheDocument()
    expect(screen.getAllByText('Steak with boiled vegetables').length).toBeGreaterThan(0)
    expect(screen.getByText('Avocado toast with egg')).toBeInTheDocument()
    expect(screen.getByText('Recent Posts')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /instagram post/i })).toHaveLength(10)
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)

    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })

  it('opens and closes the trending panel via the hamburger and close icon', async () => {
    const user = userEvent.setup()
    const { container } = render(<Page />)

    const panel = container.querySelector('aside[aria-label="Trending posts panel"]')
    expect(panel).toHaveAttribute('aria-hidden', 'true')

    await user.click(screen.getByRole('button', { name: 'Open trending panel' }))
    expect(panel).not.toHaveAttribute('aria-hidden', 'true')

    await user.click(screen.getByRole('button', { name: 'Close trending panel' }))
    expect(panel).toHaveAttribute('aria-hidden', 'true')
  })
})
