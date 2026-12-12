import { fireEvent, render, screen } from '@testing-library/react'
import { act } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { setReadyState } from '../test/helpers'
import { BottomBars, SkipLink, TopChrome } from './Chrome'

afterEach(() => {
  vi.useRealTimers()
  setReadyState('complete')
})

describe('SkipLink', () => {
  it('points at the main landmark', () => {
    render(<SkipLink />)
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
      'href',
      '#main-content',
    )
  })
})

describe('TopChrome', () => {
  it('renders the skip link and the progress bar but no overlay on a loaded document', () => {
    setReadyState('complete')
    render(<TopChrome />)

    expect(screen.getByRole('link', { name: 'Skip to content' })).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Reading progress' })).toBeInTheDocument()
    expect(screen.queryByTestId('preloader')).not.toBeInTheDocument()
  })
})

describe('BottomBars', () => {
  it('swaps the phone action bar for the consent strip after 1.5 s, then frees it again', () => {
    vi.useFakeTimers()
    render(<BottomBars />)

    expect(screen.getByTestId('mobile-cta')).toBeInTheDocument()
    expect(screen.queryByRole('dialog', { name: 'Cookie notice' })).not.toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1500)
    })
    expect(screen.getByRole('dialog', { name: 'Cookie notice' })).toBeInTheDocument()
    expect(screen.queryByTestId('mobile-cta')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Accept All' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByTestId('mobile-cta')).toBeInTheDocument()
  })

  it('also frees the phone action bar when the strip is declined', () => {
    vi.useFakeTimers()
    render(<BottomBars />)

    act(() => {
      vi.advanceTimersByTime(1500)
    })
    fireEvent.click(screen.getByRole('button', { name: 'Decline' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByTestId('mobile-cta')).toBeInTheDocument()
  })

  it('keeps the back-to-top disc mounted alongside the bars', () => {
    vi.useFakeTimers()
    render(<BottomBars />)

    expect(screen.getByRole('button', { name: 'Back to top' })).toBeInTheDocument()
  })
})
