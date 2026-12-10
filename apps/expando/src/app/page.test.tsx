import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders the Expanda template', () => {
    render(<Page />)
    expect(screen.getByText('Expanda')).toBeInTheDocument()
    expect(screen.getByText('Manage')).toBeInTheDocument()
  })
})
