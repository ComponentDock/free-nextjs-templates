import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Page from './page'
import { blogFilters, heroSlides, nextSlideLabel, newsletterError, subscribeLabel } from '../data'

describe('Page', () => {
  it('composes the header, main and footer landmarks', () => {
    render(<Page />)
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders key sections end to end', () => {
    render(<Page />)
    expect(screen.getByRole('heading', { name: 'Game on!' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Latest News' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Trending' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Promo video of the game' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Subscribe to our newsletter' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Login / Register' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Pinterest' }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: 'Read More' }).length).toBeGreaterThan(3)
  })

  it('cycles the hero slider through its slides', async () => {
    const user = userEvent.setup()
    render(<Page />)
    const next = screen.getByRole('button', { name: nextSlideLabel })
    const firstSlide = document.querySelector('[data-slide]')?.getAttribute('data-slide')
    expect(firstSlide).toBe(heroSlides[0]!.seed)
    await user.click(next)
    expect(document.querySelector('[data-slide]')?.getAttribute('data-slide')).toBe(
      heroSlides[1]!.seed,
    )
    const dots = document.querySelectorAll('span.rounded-full')
    expect(dots).toHaveLength(heroSlides.length)
    expect(dots[0]!.className).not.toContain('bg-magenta')
    expect(dots[1]!.className).toContain('bg-magenta')
  })

  it('switches the active blog filter', async () => {
    const user = userEvent.setup()
    render(<Page />)
    const racing = screen.getByRole('button', { name: blogFilters[0] })
    expect(racing.className).toContain('after:bg-magenta')
    const shooters = screen.getByRole('button', { name: blogFilters[1] })
    await user.click(shooters)
    expect(shooters.className).toContain('after:bg-magenta')
    expect(racing.className).not.toContain('after:bg-magenta')
  })

  it('reports an invalid newsletter submission via role=alert', async () => {
    const user = userEvent.setup()
    render(<Page />)
    await user.type(screen.getByLabelText('Email address'), 'not-an-email')
    await user.click(screen.getByRole('button', { name: subscribeLabel }))
    expect(screen.getByRole('alert')).toHaveTextContent(newsletterError)
  })

  it('credits Component Dock in the footer', () => {
    render(<Page />)
    const credit = screen.getByRole('link', { name: 'Component Dock' })
    expect(credit).toHaveAttribute('href', 'https://www.componentdock.com/')
  })
})
