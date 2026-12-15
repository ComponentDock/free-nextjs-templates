import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { WhyUs } from './WhyUs'

describe('WhyUs', () => {
  it('renders the section heading and the four numbered FAQ items', () => {
    render(<WhyUs />)
    expect(screen.getByRole('heading', { name: /Why Us/i })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /What Should I Do If My Interior Broken/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /What Is Your Location/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Robus Building/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /What Is Your Main Services/ })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4)
  })

  it('renders one check icon per FAQ card', () => {
    const { container } = render(<WhyUs />)
    expect(container.querySelectorAll('svg')).toHaveLength(4)
  })
})
