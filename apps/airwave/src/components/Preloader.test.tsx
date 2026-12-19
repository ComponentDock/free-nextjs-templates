import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Preloader, getServerSnapshot } from './Preloader'

function stubReadyState(value: string) {
  Object.defineProperty(document, 'readyState', {
    value,
    configurable: true,
  })
}

afterEach(() => {
  stubReadyState('complete')
  vi.restoreAllMocks()
})

describe('Preloader', () => {
  it('reports the server snapshot as loaded, so the export ships no overlay', () => {
    expect(getServerSnapshot()).toBe(true)
  })

  it('shows the loading overlay while the page is loading', () => {
    stubReadyState('loading')
    render(<Preloader />)

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })

  it('hides the overlay when the window finishes loading', () => {
    stubReadyState('loading')
    render(<Preloader />)

    // The store re-reads the document state when the load event fires; in a
    // real browser `readyState` is already `complete` by then.
    stubReadyState('complete')
    fireEvent(window, new Event('load'))
    expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument()
  })

  it('hides the overlay immediately when the page is already complete', () => {
    stubReadyState('complete')
    render(<Preloader />)

    expect(screen.queryByRole('status', { name: 'Loading' })).not.toBeInTheDocument()
  })

  it('removes the load listener on unmount', () => {
    stubReadyState('loading')
    const removeSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<Preloader />)

    unmount()
    expect(removeSpy).toHaveBeenCalledWith('load', expect.any(Function))
  })
})
