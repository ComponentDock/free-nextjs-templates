import '@testing-library/jest-dom/vitest'

// jsdom's scrollTo is an unimplemented stub that logs noise; in-page anchor clicks would hit it.
Object.defineProperty(window, 'scrollTo', {
  configurable: true,
  writable: true,
  value: () => {},
})

// Deterministic media baseline for this app's tests. jsdom 31 ships a
// `matchMedia` that evaluates width queries against its default 1024 px
// window — so an unstubbed `'(min-width: 1024px)'` answers true and every
// component would render its desktop branch. The baseline pins the opposite:
// no reduced-motion preference, every viewport query below its breakpoint
// (the phone layout), which is what the component tests assert by default.
// Tests that need another answer call `stubMedia()` from ../test/helpers.
window.matchMedia = ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener() {},
  removeEventListener() {},
  addListener() {},
  removeListener() {},
  dispatchEvent: () => false,
})) as unknown as typeof window.matchMedia
