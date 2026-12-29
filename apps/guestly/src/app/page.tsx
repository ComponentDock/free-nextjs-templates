import { BookingForm } from '../components/BookingForm'

/* Guestly — single-page room reservation widget. Section order matches the
   reference 1:1: one full-viewport #booking section on the WHITE page
   background vertically centering the near-black booking card (no navbar and
   no hero copy — the source is a bare booking form section), then a slim
   Component Dock credit band closes the page.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the client
   component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport section on the WHITE page
            background vertically centering the near-black booking card — NO
            navbar and NO hero copy (the source is a bare booking form
            section); a slim Component Dock credit band closes the page. */}
        <section
          id="booking"
          className="flex min-h-screen items-center justify-center bg-white px-[15px] py-10"
        >
          <BookingForm />
        </section>
      </main>
      <footer className="border-t border-black/10 bg-white py-6 text-center text-[13px] text-panel/70">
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
