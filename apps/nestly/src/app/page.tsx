import { BookingForm } from '../components/BookingForm'

/* Seeded picsum placeholder for the source tropical-beach photograph (the
   original background.jpg must not be copied). */
const SECTION_IMAGE = 'https://picsum.photos/seed/nestly-paradise/1920/1080'

/* Nestly — single-page hotel booking widget. Section order matches the
   reference 1:1: one full-viewport #booking section with the full-bleed
   cover/center beach photo page background (NO overlay — the source photo
   shows at full saturation), vertically centering the WHITE HORIZONTAL
   booking bar, then a slim Component Dock credit band closes the page.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the client
   component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport section with a full-bleed
            cover/center beach photo (NO overlay/scrim — the source photo
            shows at full saturation), vertically centering the WHITE
            horizontal booking bar. The reference is a bare booking-form
            section, so there is no navbar; the page closes with the slim
            Component Dock footer. */}
        <section
          id="booking"
          className="relative flex min-h-screen items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: `url('${SECTION_IMAGE}')` }}
        >
          <div className="relative z-10 mx-auto w-full max-w-[1140px] px-[15px] py-10">
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5e5e5] bg-white py-6 text-center text-[13px] text-[#6b6b6b]">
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
