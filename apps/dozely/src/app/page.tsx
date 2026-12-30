import { ReservationForm } from '../components/ReservationForm'

/* Dozely — single-page hotel reservation form. Section order matches the
   reference 1:1: one full-viewport #booking section on a plain WHITE page
   (the source #booking has NO page-level background — the resort-dusk
   photo lives INSIDE the card), vertically centering the booking card; no
   navbar (the reference is a bare booking form section); the Component
   Dock credit line sits below it.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the
   client component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport section on a plain WHITE page
            (the source #booking has NO page-level background — the resort
            photo lives INSIDE the card), vertically centering the booking
            card; no navbar (source is a bare booking form section). */}
        <section
          id="booking"
          className="flex min-h-screen items-center justify-center bg-white px-[15px] py-10"
        >
          <ReservationForm />
        </section>
      </main>
      <footer className="border-t border-brand/20 bg-white py-6 text-center text-[13px] text-neutral-600">
        <p>
          More templates at{' '}
          <a
            className="font-semibold text-deep underline-offset-4 hover:underline"
            href="https://www.componentdock.com/"
          >
            Component Dock
          </a>
        </p>
      </footer>
    </>
  )
}
