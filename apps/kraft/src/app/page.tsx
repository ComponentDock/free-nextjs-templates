import { About } from '../components/About'
import { CtaBand } from '../components/CtaBand'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Portfolio } from '../components/Portfolio'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'

/* Kraft — creative agency / portfolio one-pager, recreation of the
   reference design. Section order (1:1): navbar → hero → portfolio →
   about → services → testimonial → CTA band → footer, inside the twin's
   `flex min-h-screen flex-col bg-white font-sans text-ink` wrapper with
   the skip link and the `main flex-1` landmark.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the
   two client components (`Navbar` — menu + Services-dropdown state,
   `Testimonials` — index state + 5s autoplay interval), exactly like
   the twin's component tree. Every other file has no client-only APIs
   and stays a server component. */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-brand focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Portfolio />
        <About />
        <Services />
        <Testimonials />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
