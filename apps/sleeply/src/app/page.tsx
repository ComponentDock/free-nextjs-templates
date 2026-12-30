import { BookingForm } from '../components/BookingForm'

/* Seeded picsum placeholder for the source daytime-cityscape photograph (the
   original background.jpg must not be copied). The prep spec pinned seed
   sleeply-1, but that seed resolves to a forest path; picsum id/1029 — a
   color daytime aerial of New York (dense skyscrapers around Central Park
   under a bright blue sky) — is used instead to match the source photo's
   daytime-cityscape subject (same seed as the React twin). */
const SECTION_IMAGE = 'https://picsum.photos/id/1029/1920/1080'

/* Sleeply — single-page hotel reservation form. Section order matches the
   reference 1:1: one full-viewport #booking section with the full-bleed
   cover/center daytime-cityscape photo page background (NO scrim — the solid
   WHITE card provides its own contrast, the photo stays fully visible around
   it), vertically centering the booking-form card; NO headline, NO navbar
   (the reference is a bare booking-form section); the Component Dock credit
   line sits below it.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the
   client component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport section with the full-bleed photo
          page background (NO scrim — the solid WHITE card provides its own
          contrast, the photo stays fully visible around it), vertically
          centering the booking-form card; NO headline, NO navbar (the reference is
          a bare booking-form section); the Component Dock credit line sits
          below it. */}
        <section
          id="booking"
          className="flex min-h-screen items-center justify-center bg-cover bg-center px-[15px] py-10"
          style={{ backgroundImage: `url('${SECTION_IMAGE}')` }}
        >
          {/* Bootstrap container width (the card itself has no max-width). */}
          <div className="w-full max-w-[1140px]">
            <BookingForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-black/10 bg-white py-6 text-center text-[13px] text-ink">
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
