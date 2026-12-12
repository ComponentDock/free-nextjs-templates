'use client'

import { useSyncExternalStore } from 'react'

/**
 * White overlay with a brand ring. The store is the document's own
 * `readyState`, read through `useSyncExternalStore`: the server snapshot says
 * "loaded" (so the static export ships no overlay and hydration agrees), the
 * client re-checks after hydration, and the `load` event drives the
 * dismissal. A document that is already complete (a cached visit, or jsdom)
 * never traps the overlay.
 */
function subscribeToLoad(onStoreChange: () => void): () => void {
  window.addEventListener('load', onStoreChange)
  return () => window.removeEventListener('load', onStoreChange)
}

/** Server snapshot: the prerender has no document, so it renders no overlay. */
export function getServerSnapshot(): boolean {
  return true
}

export function Preloader() {
  const loaded = useSyncExternalStore(
    subscribeToLoad,
    () => document.readyState === 'complete',
    getServerSnapshot,
  )

  if (loaded) {
    return null
  }

  return (
    <div
      aria-hidden="true"
      data-testid="preloader"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-white"
    >
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-primary-600" />
    </div>
  )
}
