import { CarBookingForm } from '../components/CarBookingForm'

/* Seeded picsum placeholder for the source yellow-taxis city-street
   photograph (the original background.jpg must not be copied). Seed
   `drivly-city` renders an aerial downtown scene with streets and cars,
   matching the urban driving mood of the source photo. */
const SECTION_IMAGE = 'https://picsum.photos/seed/drivly-city/1920/1080'

/* Drivly — single-page car booking widget. Section order matches the
   reference 1:1: one full-viewport #booking section with the full-bleed
   cover/center city-street photo page background dimmed by a 60% black
   overlay scrim (source #booking::before rgba(0,0,0,0.6)), vertically
   centering the DARK #101113 booking card, then a slim Component Dock
   credit band closes the page.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the client
   component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport section with the full-bleed
            photo page background dimmed by the 60% black overlay scrim,
            vertically centering the dark booking card; no navbar (the
            reference is a bare booking-form section). */}
        <section
          id="booking"
          className="relative flex min-h-screen items-center justify-center bg-cover bg-center px-[15px] py-10"
          style={{ backgroundImage: `url('${SECTION_IMAGE}')` }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-black/60" />

          <div className="relative w-full">
            <CarBookingForm />
          </div>
        </section>
      </main>
      <footer className="bg-ink py-6 text-center text-[13px] text-white/60">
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
