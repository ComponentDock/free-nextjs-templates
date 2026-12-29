import { BookingForm } from '../components/BookingForm'

/* Seeded picsum placeholder for the source pool-resort photograph (the
   original background.jpg must not be copied). */
const SECTION_IMAGE = 'https://picsum.photos/seed/coastly-1/1920/1080'

/* Coastly — single-page hotel booking widget. Section order matches the
   reference 1:1: one full-viewport #booking section with the full-bleed
   photo page background washed out by an 85% white overlay, vertically
   centering a two-column row — RIGHT CTA copy (h1 + paragraph) and LEFT
   dark form block — then a slim Component Dock credit band closes the page.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the client
   component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport section with a full-bleed
          cover/center photo (pool resort) washed out by an 85% white
          overlay, vertically centering a two-column row — dark form block
          LEFT, "Book Now!" CTA RIGHT. NO navbar; a minimal Component Dock
          footer closes the page (the design is a bare booking-form section). */}
        <section
          id="booking"
          className="relative flex min-h-screen items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: `url('${SECTION_IMAGE}')` }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-wash" />
          <div className="relative z-10 mx-auto w-full max-w-[1140px] px-[15px] py-10">
            <div className="grid grid-cols-1 items-center gap-y-10 lg:grid-cols-12 lg:gap-x-8">
              {/* CTA copy column (.booking-cta): col-md-7 push-5 — right side
                on desktop, stacks above the form below 992px (DOM order). */}
              <div className="mb-[30px] mt-20 lg:col-span-7 lg:col-start-6">
                <h1 className="text-[58px] font-normal uppercase leading-tight text-ink">
                  Book Now!
                </h1>
                <p className="text-[16px] leading-relaxed text-ink">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate laboriosam
                  numquam at consequatur quisquam suscipit.
                </p>
              </div>

              {/* Dark form block (.booking-form): col-md-4 pull-7 — left side
                on desktop. */}
              <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
                <BookingForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-separator/50 bg-white py-6 text-center text-[13px] text-ink">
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
