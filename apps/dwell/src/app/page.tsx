import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { PropertyInformation } from '../components/PropertyInformation'
import { BrowseApartments } from '../components/BrowseApartments'
import { FeaturedApartments } from '../components/FeaturedApartments'
import { Testimonials } from '../components/Testimonials'
import { News } from '../components/News'
import { SocialStrip } from '../components/SocialStrip'
import { Footer } from '../components/Footer'

/* Dwell — single-page apartment-rental landing. Section order matches the
   React twin's `App.tsx` 1:1: transparent navbar over the full-viewport
   hero → property-information panel → browse apartments → featured
   apartments → testimonials → news → social strip → footer, plus the
   repo-standard Component Dock credit.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   effect — the twin's title effect is expressed as metadata); all
   interactive state (navbar dropdown + mobile panel, testimonial
   carousel, newsletter form) stays inside the three client components
   (`Navbar`, `Testimonials`, `Footer`), exactly like the twin's
   component tree. Every other section has no client-only APIs and stays
   a server component. */

export default function Page() {
  return (
    <div className="font-sans">
      <Navbar />
      <main>
        <Hero />
        <PropertyInformation />
        <BrowseApartments />
        <FeaturedApartments />
        <Testimonials />
        <News />
        <SocialStrip />
      </main>
      <Footer />
    </div>
  )
}
