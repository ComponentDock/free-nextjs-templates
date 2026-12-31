import { About } from '../components/About'
import { Events } from '../components/Events'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Testimonials } from '../components/Testimonials'
import { Video } from '../components/Video'
import { Works } from '../components/Works'

/* Lensly — wedding & event photographer one-pager, recreation of the
   reference design. Section order (1:1): navbar → hero → works → about →
   video → testimonials → events → footer, inside the twin's `flex
   min-h-screen flex-col bg-white font-sans text-ink` wrapper with the
   `main flex-1` landmark.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the
   four client components (`Navbar` — scroll + mobile-menu state, `Video`
   — lightbox open state, `VideoLightbox` — Escape effect, `Footer` —
   newsletter form state), exactly like the twin's component tree. Every
   other file has no client-only APIs and stays a server component. */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink">
      <main className="flex-1">
        <Navbar />
        <Hero />
        <Works />
        <About />
        <Video />
        <Testimonials />
        <Events />
        <Footer />
      </main>
    </div>
  )
}
