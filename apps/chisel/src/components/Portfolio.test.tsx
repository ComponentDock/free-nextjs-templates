import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Portfolio } from './Portfolio'

describe('Portfolio', () => {
  it('renders the heading, a project slide, and slider controls', () => {
    render(<Portfolio />)
    expect(screen.getByRole('heading', { level: 2, name: /portfolio/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: /Project Title/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /previous project/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /next project/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See Case Study' })).toBeInTheDocument()
  })

  it('shows the seeded project photo for the visible slide', () => {
    render(<Portfolio />)
    const image = screen.getByRole('img', { name: 'Project Title One' })
    expect(image).toHaveAttribute('src', expect.stringContaining('chisel-project-1'))
  })

  it('advances to the next project with the next button', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    const first = screen.getByRole('heading', { level: 3, name: /Project Title/ }).textContent
    await user.click(screen.getByRole('button', { name: /next project/i }))
    const second = screen.getByRole('heading', { level: 3, name: /Project Title/ }).textContent
    expect(second).not.toBe(first)
    expect(second).toBe('Project Title Two')
    await user.click(screen.getByRole('button', { name: /previous project/i }))
    expect(screen.getByRole('heading', { level: 3, name: /Project Title/ }).textContent).toBe(first)
  })

  it('wraps around from the last project back to the first', async () => {
    const user = userEvent.setup()
    render(<Portfolio />)
    const prev = screen.getByRole('button', { name: /previous project/i })
    await user.click(prev)
    expect(
      screen.getByRole('heading', { level: 3, name: 'Project Title Four' }),
    ).toBeInTheDocument()
  })
})
