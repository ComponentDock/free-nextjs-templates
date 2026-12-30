import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { VolunteerSection } from '../components/VolunteerSection'
import { ServicesBand } from '../components/ServicesBand'
import { CausesCarousel } from '../components/CausesCarousel'
import { Testimonials } from '../components/Testimonials'
import { Footer } from '../components/Footer'

/* Succor — single-page charity/nonprofit landing. Section order matches the
   reference 1:1: transparent navbar over the photo hero → volunteer /
   donation split → services band → causes carousel → Success Stories
   testimonials → dark 4-widget footer, plus the repo-standard Component
   Dock credit.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   effect — the React twin's App.tsx title effect is dropped); all
   interactive state (mobile nav toggle, testimonial slider index,
   donation count-up) stays inside the three client components
   (`Navbar`, `Testimonials`, `DonationCounter`), exactly like the React
   twin's component tree. Every other section has no client-only APIs and
   stays a server component. */

export default function Page() {
  return (
    <div className="font-sans">
      {/* Transparent navbar floats over the hero (absolute, top 20px). */}
      <Navbar />
      <main>
        <Hero />
        <VolunteerSection />
        <ServicesBand />
        <CausesCarousel />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
