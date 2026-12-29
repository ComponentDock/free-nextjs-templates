import { BookingForm } from '../components/BookingForm'

/* Stayly — single-page travel reservation form. Section order matches the
   reference 1:1: one full-viewport #booking light-gray section with the
   white split-screen card centered (seeded placeholder photo panel on the
   left, form on the right), then the Component Dock credit band (the
   source ships no design footer, so the credit is chrome only).

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the
   client component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        <section
          id="booking"
          className="flex min-h-screen items-center justify-center bg-mist px-4 py-10"
        >
          <BookingForm />
        </section>
      </main>
      <footer className="border-t border-fog bg-mist py-6 text-center text-[13px] text-navy">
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
