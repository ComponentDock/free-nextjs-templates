import { renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { resetMedia, stubMedia } from '../test/helpers'
import { prefersReducedMotion, useReducedMotion } from './motion'

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  resetMedia()
})

describe('prefersReducedMotion', () => {
  it('reads the reduce query when the browser answers it', () => {
    stubMedia({ '(prefers-reduced-motion: reduce)': true })
    expect(prefersReducedMotion()).toBe(true)
  })

  it('is false when the visitor has no preference', () => {
    stubMedia({})
    expect(prefersReducedMotion()).toBe(false)
  })

  it('is false when the environment has no matchMedia at all', () => {
    vi.stubGlobal('matchMedia', undefined)
    expect(prefersReducedMotion()).toBe(false)
  })

  it('is false when there is no window at all (static-export prerender)', () => {
    vi.stubGlobal('window', undefined)
    expect(prefersReducedMotion()).toBe(false)
    vi.unstubAllGlobals()
  })
})

describe('useReducedMotion', () => {
  it('exposes the preference read at mount', () => {
    stubMedia({ '(prefers-reduced-motion: reduce)': true })
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(true)
  })

  it('exposes false when motion is allowed', () => {
    stubMedia({})
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(false)
  })
})
