import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Estimate } from './Estimate'

describe('Estimate', () => {
  it('renders the estimate headline, service id, and CTA link', () => {
    const { container } = render(<Estimate />)
    expect(
      screen.getByRole('heading', { level: 2, name: /Get to Know Project Estimate/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Get Estimate' })).toHaveAttribute('href', '#contact')
    // the band carries id="service" so the navbar's Service link resolves
    expect(container.querySelector('section')?.id).toBe('service')
  })
})
