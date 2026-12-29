import { BookingForm } from '../components/BookingForm'

/* Roomzy — single-page hotel booking form. Section order matches the
   reference 1:1: one full-viewport white #booking section with the form
   vertically centered, followed by the Component Dock credit band (the
   source ships no design footer, so the credit is chrome only).

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, native validation, the confirmation swap) stays
   inside the client component, exactly like the React twin's component
   tree. */
export default function Page() {
  return (
    <>
      <main>
        <section
          id="booking"
          className="flex min-h-screen items-center justify-center bg-white px-4 py-10"
        >
          <BookingForm />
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
