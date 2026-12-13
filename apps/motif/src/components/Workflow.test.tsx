import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Workflow } from './Workflow'

describe('Workflow', () => {
  it('renders the heading and four workflow steps', () => {
    render(<Workflow />)

    expect(
      screen.getByRole('heading', { name: 'This is how we work on Projects' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'This is the first step' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 }).length).toBeGreaterThanOrEqual(4)
  })

  it('numbers the four steps in order', () => {
    const { container } = render(<Workflow />)

    const titles = Array.from(container.querySelectorAll('h3')).map((node) => node.textContent)
    expect(titles).toEqual([
      'This is the first step',
      'This is the second step',
      'This is the third step',
      'This is the fourth step',
    ])
  })
})
