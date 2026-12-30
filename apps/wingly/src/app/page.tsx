import { BookingForm } from '../components/BookingForm'

/* Seeded picsum placeholder for the source airplane-wing-over-clouds
   photograph (the original background.jpg must not be copied). The prep
   spec pinned seed wingly-1, but that seed resolves to a beach scene; seed
   wingly-9 (Golden Gate bridge rising above a sea of fog under a pale blue
   sky — "above the clouds") is used instead to match the source photo's
   sky/clouds subject. */
const SECTION_IMAGE = 'https://picsum.photos/seed/wingly-9/1920/1080'

/* Wingly — single-page flight booking widget. Section order matches the
   reference 1:1: one full-viewport #booking section with the full-bleed
   cover/center cloudscape photo page background (NO scrim — the card's own
   rgba(0,0,0,0.7) provides the contrast), vertically centering the
   full-width dark translucent booking card, then a slim Component Dock
   credit band closes the page.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (form fields, validation, the summary reveal) stays inside the client
   component, exactly like the React twin's component tree. */

export default function Page() {
  return (
    <>
      <main>
        {/* Single-section demo: full-viewport section with the full-bleed photo
          page background (NO scrim — the card's own rgba(0,0,0,0.7) provides
          the contrast), vertically centering the full-width dark booking
          card; NO navbar, NO headline/CTA column (the reference is a bare
          booking form section) — only the repo-standard credit footer follows. */}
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
      <footer className="bg-ink py-6 text-center text-[13px] text-white/70">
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
