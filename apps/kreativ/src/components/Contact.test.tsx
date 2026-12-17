import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Contact } from './Contact'

describe('Contact', () => {
  it('renders the heading, intro, and four contact blocks', () => {
    render(<Contact />)
    expect(screen.getByRole('heading', { name: "Let's Work Together" })).toBeInTheDocument()
    expect(screen.getByText(/Have a project in mind/i)).toBeInTheDocument()
    expect(screen.getByText('Email Us')).toBeInTheDocument()
    expect(screen.getByText('Call Us')).toBeInTheDocument()
    expect(screen.getByText('Visit Us')).toBeInTheDocument()
    expect(screen.getByText('Follow Us')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /hello@/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /\(555\)/i })).toBeInTheDocument()
    for (const name of ['Twitter', 'Instagram', 'LinkedIn', 'Dribbble']) {
      expect(screen.getByRole('link', { name })).toBeInTheDocument()
    }
  })

  it('renders the form fields and selects', () => {
    render(<Contact />)
    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Company (optional)')).toBeInTheDocument()
    expect(screen.getByLabelText('Service Interested In')).toBeInTheDocument()
    expect(screen.getByLabelText('Budget Range')).toBeInTheDocument()
    expect(screen.getByLabelText('Project Details')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeInTheDocument()

    const service = screen.getByLabelText('Service Interested In')
    for (const option of [
      'Web Design',
      'Mobile Apps',
      'Brand Identity',
      'Digital Marketing',
      'Other',
    ]) {
      expect(screen.getByRole('option', { name: option })).toBeInTheDocument()
    }
    expect((service as HTMLSelectElement).options).toHaveLength(6)
    const budget = screen.getByLabelText('Budget Range')
    for (const option of [
      '$5,000 - $10,000',
      '$10,000 - $25,000',
      '$25,000 - $50,000',
      '$50,000+',
    ]) {
      expect(screen.getByRole('option', { name: option })).toBeInTheDocument()
    }
    expect((budget as HTMLSelectElement).options).toHaveLength(5)
  })

  it('blocks submission and shows five errors for an empty form', async () => {
    const user = userEvent.setup()
    render(<Contact />)
    await user.click(screen.getByRole('button', { name: /Send Message/i }))
    expect(screen.getAllByRole('alert')).toHaveLength(5)
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Please select a service.')).toBeInTheDocument()
    expect(screen.getByText('Please select a budget range.')).toBeInTheDocument()
    expect(screen.getByText('Please tell us about your project.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('rejects an invalid email address', async () => {
    const user = userEvent.setup()
    render(<Contact />)
    await user.type(screen.getByLabelText('Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.selectOptions(screen.getByLabelText('Service Interested In'), 'Web Design')
    await user.selectOptions(screen.getByLabelText('Budget Range'), '$10,000 - $25,000')
    await user.type(screen.getByLabelText('Project Details'), 'A brand new website.')
    await user.click(screen.getByRole('button', { name: /Send Message/i }))
    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument()
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('shows a success state for a valid submission', async () => {
    const user = userEvent.setup()
    render(<Contact />)
    await user.type(screen.getByLabelText('Name'), 'Jane Doe')
    await user.type(screen.getByLabelText('Email'), 'jane@example.com')
    await user.type(screen.getByLabelText('Company (optional)'), 'Acme Inc.')
    await user.selectOptions(screen.getByLabelText('Service Interested In'), 'Web Design')
    await user.selectOptions(screen.getByLabelText('Budget Range'), '$10,000 - $25,000')
    await user.type(screen.getByLabelText('Project Details'), 'A brand new website.')
    await user.click(screen.getByRole('button', { name: /Send Message/i }))
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(screen.getByText('Message sent successfully!')).toBeInTheDocument()
    expect(screen.getByText(/Thank you, Jane Doe/i)).toBeInTheDocument()
    expect(screen.queryByLabelText('Name')).not.toBeInTheDocument()
  })
})
