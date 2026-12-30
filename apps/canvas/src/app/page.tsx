import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { PortfolioMosaic } from '../components/PortfolioMosaic'
import { Services } from '../components/Services'
import { BlogCarousel } from '../components/BlogCarousel'
import { ClientLogos } from '../components/ClientLogos'
import { Footer } from '../components/Footer'

/* Canvas — single-page layout. Section order 1:1 with the
   design: navbar → black hero → portfolio mosaic (overlapping the hero) →
   services → indigo blog band → client logos → white footer. Body text is
   Source Serif Pro (font-serif on the root); all headings are Poppins.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (navbar scroll/mobile state, hero video lightbox,
   blog carousel paging) stays inside the four client components
   (`Navbar`, `Hero`, `VideoLightbox`, `BlogCarousel`), exactly like the
   twin's component tree. Every other section has no client-only APIs and
   stays a server component. */

export default function Page() {
  return (
    <div className="font-serif text-body">
      <Navbar />
      <main>
        <Hero />
        <PortfolioMosaic />
        <Services />
        <BlogCarousel />
        <ClientLogos />
      </main>
      <Footer />
    </div>
  )
}
