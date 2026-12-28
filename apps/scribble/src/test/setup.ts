import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

// jsdom does not implement window.scrollTo (Rail scroll-to-top button).
Object.defineProperty(window, 'scrollTo', {
  value: vi.fn(),
  writable: true,
})

/* jsdom 30 removed localStorage/sessionStorage (breaking change). The app
   does not currently persist anything, but provide a small in-memory Storage
   polyfill for symmetry with the other template apps. */
class MemoryStorage implements Storage {
  private readonly store = new Map<string, string>()

  get length(): number {
    return this.store.size
  }

  clear(): void {
    this.store.clear()
  }

  getItem(key: string): string | null {
    return this.store.get(key) ?? null
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null
  }

  removeItem(key: string): void {
    this.store.delete(key)
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value))
  }
}

if (!window.localStorage) {
  Object.defineProperty(window, 'localStorage', {
    value: new MemoryStorage(),
    configurable: true,
  })
}
