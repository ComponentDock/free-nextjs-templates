import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Services } from './Services'

describe('Services', () => {
  it('renders the section heading and service cards', () => {
    render(<Services />)
    expect(screen.getByRole('heading', { name: /Our Specialty/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Automative Manufacturing/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Mechanical Engineering/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Oil & Gas Energy/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Industrial Construction/i })).toBeInTheDocument()
  })

  it('links every Read More to the contact anchor', () => {
    render(<Services />)
    const readMore = screen.getAllByRole('link', { name: /Read More/i })
    expect(readMore).toHaveLength(4)
    for (const link of readMore) {
      expect(link).toHaveAttribute('href', '#contact')
    }
  })

  it('renders four articles with icon and blurb content', () => {
    const { container } = render(<Services />)
    const articles = within(container).getAllByRole('article')
    expect(articles).toHaveLength(4)
    for (const article of articles) {
      expect(article.querySelector('svg')).not.toBeNull()
      expect(article.textContent).toContain('Lorem ipsum dolor sit amet')
    }
  })
})
