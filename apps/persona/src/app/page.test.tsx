import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Page from './page'

describe('Page', () => {
  it('composes the page in the reference section order', () => {
    render(<Page />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()

    const hero = screen.getByRole('region', { name: 'Personal Website' })
    const services = screen.getByRole('region', { name: 'Services' })
    const projects = screen.getByRole('region', { name: 'Projects' })
    const clients = screen.getByRole('region', { name: 'Clients' })
    const experience = screen.getByRole('region', { name: 'Experience' })
    const contact = screen.getByRole('region', { name: 'Contact' })

    expect(hero.compareDocumentPosition(services) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(
      services.compareDocumentPosition(projects) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(
      projects.compareDocumentPosition(clients) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(
      clients.compareDocumentPosition(experience) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    expect(
      experience.compareDocumentPosition(contact) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('renders the floating action bar inside the hero region', () => {
    render(<Page />)
    const hero = screen.getByRole('region', { name: 'Personal Website' })
    expect(within(hero).getByRole('complementary', { name: 'Quick actions' })).toBeInTheDocument()
  })

  it('renders the white shell with the app typography', () => {
    const { container } = render(<Page />)

    const shell = container.firstElementChild as HTMLElement
    expect(shell).toHaveClass('min-h-screen')
    expect(shell).toHaveClass('bg-white')
    expect(shell).toHaveClass('font-sans')
  })
})
