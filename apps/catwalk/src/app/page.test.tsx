import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Page from './page'

describe('Page', () => {
  it('composes all sections in reference order with header and footer landmarks', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Your Career of A Model')
    expect(screen.getByRole('heading', { name: 'Search A Model' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'What we do' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'We Are Model Agency' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Popular Model' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'My satisfied customer says' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Latest Fashion Shows' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Case Study' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'About Me' })).toBeInTheDocument()
  })

  it('links the footer credit to Component Dock', () => {
    render(<Page />)
    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('filters the model grid when a search is submitted', async () => {
    const user = userEvent.setup()
    render(<Page />)

    expect(screen.getByRole('heading', { name: 'Patricia Becket' })).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('Height'), '5.8')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(screen.getByRole('heading', { name: 'Emily Stewart' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Patricia Becket' })).not.toBeInTheDocument()
  })
})
