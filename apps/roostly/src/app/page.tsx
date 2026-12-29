import { BookingForm } from '../components/BookingForm'

/* Roostly — single-page travel booking form. Section order matches the
   reference 1:1: one full-viewport #booking section with a seeded
   placeholder hero photo (the source background must not be copied) under
   a translucent white 15% wash, the white form card centered, then the
   Component Dock credit band (the source ships no design footer, so the
   credit is chrome only).

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, native validation, the summary reveal) stays inside
   the client component, exactly like the React twin's component tree. */

/* Seeded placeholder hero photo — the source background.jpg must not be
   copied (dusk/bridge-like landscape). */
const HERO_IMAGE = 'https://picsum.photos/seed/roostly-1/1920/1080'

export default function Page() {
  return (
    <>
      <main>
        <section
          id="booking"
          className="relative min-h-screen bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
        >
          {/* Translucent white wash (rgba(255,255,255,0.15)) — NOT a color tint. */}
          <div aria-hidden="true" className="absolute inset-0 bg-white/15" />
          <div className="relative flex min-h-screen items-center justify-center px-4 py-10">
            <BookingForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-black/5 bg-white py-6 text-center text-[13px] text-neutral-500">
        <p>
          More templates at{' '}
          <a
            className="font-semibold text-brand underline-offset-4 hover:underline"
            href="https://www.componentdock.com/"
          >
            Component Dock
          </a>
        </p>
      </footer>
    </>
  )
}
