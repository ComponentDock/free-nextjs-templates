'use client'

import { useSyncExternalStore } from 'react'
import { Diamond } from 'lucide-react'

/* The store is the document's own `readyState`, read through
   `useSyncExternalStore`: the server snapshot says "loaded" (so the static
   export ships no overlay and hydration agrees), the client re-checks after
   hydration, and the `load` event drives the dismissal. A document that is
   already complete (a cached visit, or jsdom) never traps the overlay. */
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
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-gray-950"
    >
      <span className="flex h-14 w-14 animate-pulse items-center justify-center rounded-xl bg-primary-900 text-accent-400">
        <Diamond className="h-7 w-7" aria-hidden="true" />
      </span>
    </div>
  )
}
