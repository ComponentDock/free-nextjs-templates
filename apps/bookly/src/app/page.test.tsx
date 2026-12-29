import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Page from './page'

describe('Page', () => {
  it('renders a full-viewport section with the full-bleed photo background and white overlay', () => {
    render(<Page />)

    const main = screen.getByRole('main')
    const section = main.querySelector('#booking') as HTMLElement
    expect(section).not.toBeNull()
    expect(section.style.backgroundImage).toContain('picsum.photos/seed/bookly-1/1920/1080')
    expect(section.className).toMatch(/min-h-screen/)
    expect(section.className).toMatch(/bg-cover/)
    expect(section.className).toMatch(/bg-center/)
    expect(section.className).toMatch(/items-center/)
    expect(section.className).toMatch(/justify-center/)

    const overlay = section.querySelector('[aria-hidden="true"]') as HTMLElement
    expect(overlay).not.toBeNull()
    expect(overlay.className).toMatch(/bg-white\/80/)
    expect(overlay.className).toMatch(/absolute/)
    expect(overlay.className).toMatch(/inset-0/)
  })

  it('renders the CTA headline and paragraph in the source typography', () => {
    render(<Page />)

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('Make your reservation')
    expect(heading.className).toMatch(/text-\[52px\]/)
    expect(heading.className).toMatch(/uppercase/)
    expect(heading.className).toMatch(/font-black/)
    expect(heading.className).toMatch(/text-ink/)

    const paragraph = screen.getByText(/Lorem ipsum dolor sit amet consectetur/)
    expect(paragraph.className).toMatch(/text-\[22px\]/)
    expect(paragraph.className).toMatch(/text-ink/)
  })

  it('renders the CTA column on the left and the white card on the right', () => {
    const { container } = render(<Page />)

    const cta = container.querySelector('section h1')?.parentElement as HTMLElement
    expect(cta.className).toMatch(/md:col-span-5/)
    expect(cta.className).toMatch(/md:pt-\[45px\]/)

    const card = container.querySelector('form')?.parentElement as HTMLElement
    expect(card).not.toBeNull()
    expect(card.className).toMatch(/bg-white/)
    expect(card.className).toMatch(/max-w-\[642px\]/)
    expect(card.className).toMatch(/shadow-\[0_0_10px_-5px/)

    const column = card.parentElement as HTMLElement
    expect(column.className).toMatch(/md:col-span-6/)
    expect(column.className).toMatch(/md:col-start-7/)
  })

  it('renders NO navbar or hero chrome (single-section form demo)', () => {
    const { container } = render(<Page />)

    expect(screen.queryByRole('navigation')).not.toBeInTheDocument()
    expect(container.querySelectorAll('section')).toHaveLength(1)
    expect(container.querySelector('main')).not.toBeNull()
  })

  it('closes the page with a Component Dock credit link', () => {
    render(<Page />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()
    expect(footer).toHaveTextContent('More templates at')
    const link = within(footer).getByRole('link', { name: 'Component Dock' })
    expect(link).toHaveAttribute('href', 'https://www.componentdock.com/')
    expect(footer).toContainElement(link)
  })
})
