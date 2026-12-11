import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('composes all sections and landmarks with the right content', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    expect(within(main).getByRole('heading', { level: 1 }).textContent).toMatch(
      /Inter relation Between Horse & Rider/,
    )

    const headings = within(main).getAllByRole('heading', { level: 2 })
    expect(
      headings.some((heading) => heading.textContent?.includes('Our Featured Services')),
    ).toBe(true)
    expect(
      headings.some((heading) =>
        heading.textContent?.includes('Choose the best plan that suits you'),
      ),
    ).toBe(true)
    expect(
      headings.some((heading) => heading.textContent?.includes('Appointment Form')),
    ).toBe(true)
    expect(
      headings.some((heading) => heading.textContent?.includes('Latest News from our Blog')),
    ).toBe(true)
    expect(headings.some((heading) => heading.textContent?.includes('Moments at the Club'))).toBe(
      true,
    )

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  }, 15000)
})
