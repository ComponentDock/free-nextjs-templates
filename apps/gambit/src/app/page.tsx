import { About } from '../components/About'
import { Blog } from '../components/Blog'
import { Faq } from '../components/Faq'
import { Footer } from '../components/Footer'
import { Gallery } from '../components/Gallery'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Newsletter } from '../components/Newsletter'
import { Pricing } from '../components/Pricing'
import { RecentUpdate } from '../components/RecentUpdate'
import { Testimonials } from '../components/Testimonials'
import { UpcomingGames } from '../components/UpcomingGames'

/* Gambit — a gaming & esports landing page. Section order mirrors the
   source template 1:1: navbar → hero → about → upcoming games → recent
   update tabs → screens gallery → testimonials → pricing → FAQ → blog →
   newsletter → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html <title> is expressed as metadata); all
   interactive state stays inside the six client components (`Navbar` —
   mobile menu + dark-mode state, `RecentUpdate` — tab state, `Gallery` —
   lightbox state, `Testimonials` — carousel state, `Faq` — accordion
   state, `Newsletter` — form state), exactly like the twin's component
   tree. Every other file has no client-only APIs and renders at build
   time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <UpcomingGames />
        <RecentUpdate />
        <Gallery />
        <Testimonials />
        <Pricing />
        <Faq />
        <Blog />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
