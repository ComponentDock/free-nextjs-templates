'use client'

import { useEffect, useState } from 'react'
import { BackToTop } from './BackToTop'
import { CookieStrip } from './CookieStrip'
import { MobileCta } from './MobileCta'
import { Preloader } from './Preloader'
import { ScrollProgress } from './ScrollProgress'

/** Keyboard entry point: hidden until focused. */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-lg focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
    >
      Skip to content
    </a>
  )
}

/** Skip link, reading progress and the load overlay — the page's first paint. */
export function TopChrome() {
  return (
    <>
      <SkipLink />
      <ScrollProgress />
      <Preloader />
    </>
  )
}

const COOKIE_DELAY_MS = 1500

/**
 * The two fixed bottom surfaces plus the back-to-top disc. The consent strip
 * slides up 1,500 ms after mount and, while it owns the bottom of the screen,
 * the phone action bar stays out of its way — one owner for both, so the two
 * can never be painted over each other.
 */
export function BottomBars() {
  const [cookieOpen, setCookieOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setCookieOpen(true), COOKIE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <MobileCta hidden={cookieOpen} />
      <CookieStrip open={cookieOpen} onDismiss={() => setCookieOpen(false)} />
      <BackToTop />
    </>
  )
}
