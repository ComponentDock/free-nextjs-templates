import { BookingForm } from '../components/BookingForm'

/* Ridely — single-page taxi booking form. Section order matches the
   reference 1:1: one full-viewport #booking section on a WHITE page (the
   section sets no background) with the near-black split-screen card
   centered (seeded placeholder photo panel on the left, form on the right),
   then the Component Dock credit band (the source ships no design footer,
   so the credit is chrome only).

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, floating labels, validation, the summary reveal)
   stays inside the client component, exactly like the React twin's
   component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport white page, card vertically
            centered — NO navbar, NO hero copy (the reference is a bare
            booking form section, plus the Component Dock credit strip
            below). */}
        <section id="booking" className="flex min-h-screen items-center justify-center">
          <BookingForm />
        </section>
      </main>
      <footer className="border-t border-ash bg-white py-5 text-center text-[13px] text-coal">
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
