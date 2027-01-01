import { Footer } from '../components/Footer'
import { Gallery } from '../components/Gallery'
import { HeroText } from '../components/HeroText'
import { Navbar } from '../components/Navbar'
import { PhotoBand } from '../components/PhotoBand'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'

/* Meridian — a business consulting landing page. Section order mirrors the
   source template 1:1: navbar → hero text → photo band → services →
   testimonials → office gallery → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html <title> is expressed as metadata); all
   interactive state stays inside the two client components (`Navbar` —
   scroll listener + mobile menu, `Testimonials` — slide index +
   autoplay), exactly like the twin's component tree. Every other file
   has no client-only APIs and renders at build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-black">
      <Navbar />
      <main className="flex-1">
        <HeroText />
        <PhotoBand />
        <Services />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
    </div>
  )
}
