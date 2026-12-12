import { render, screen } from '@testing-library/react'
import { act } from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import { setReadyState } from '../test/helpers'
import { Preloader, getServerSnapshot } from './Preloader'

afterEach(() => {
  setReadyState('complete')
})

describe('Preloader', () => {
  it('reports the server snapshot as loaded, so the export ships no overlay', () => {
    expect(getServerSnapshot()).toBe(true)
  })

  it('paints while the document is still loading, then clears on load', () => {
    setReadyState('loading')
    render(<Preloader />)

    expect(screen.getByTestId('preloader')).toBeInTheDocument()

    Object.defineProperty(document, 'readyState', { configurable: true, value: 'complete' })
    act(() => {
      window.dispatchEvent(new Event('load'))
    })

    expect(screen.queryByTestId('preloader')).not.toBeInTheDocument()
  })

  it('never paints once the document is already complete', () => {
    setReadyState('complete')
    render(<Preloader />)

    expect(screen.queryByTestId('preloader')).not.toBeInTheDocument()
  })
})
