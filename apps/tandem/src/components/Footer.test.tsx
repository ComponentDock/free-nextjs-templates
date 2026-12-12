import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Footer } from './Footer'

describe('Footer', () => {
  it('renders the link columns, subscribe form, social links, copyright, and marketplace credit', () => {
    render(<Footer />)

    for (const title of ['About', 'Solutions', 'Company']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }

    expect(screen.getByText('Manage Team')).toBeInTheDocument()
    expect(screen.getByText('Digital Agency')).toBeInTheDocument()
    expect(screen.getByText('Creative Agency')).toBeInTheDocument()

    expect(
      screen.getByRole('heading', { level: 3, name: 'Subscribe for More Features' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Subscribe email')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeInTheDocument()

    for (const social of ['GitHub', 'X', 'LinkedIn']) {
      expect(screen.getByRole('link', { name: social })).toBeInTheDocument()
    }

    expect(
      screen.getByText(`Copyright © ${new Date().getFullYear()} Tandem. All rights reserved.`),
    ).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'Component Dock' })).toHaveAttribute(
      'href',
      'https://www.componentdock.com/',
    )
  })

  it('clears the subscribe input after submitting', async () => {
    const user = userEvent.setup()
    render(<Footer />)

    const input = screen.getByLabelText('Subscribe email')
    await user.type(input, 'hello@tandem.com')
    expect(input).toHaveValue('hello@tandem.com')

    await user.click(screen.getByRole('button', { name: 'Subscribe' }))
    expect(input).toHaveValue('')
  })
})
