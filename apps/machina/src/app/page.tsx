import { About } from '../components/About'
import { Blog } from '../components/Blog'
import { Categories } from '../components/Categories'
import { Contact } from '../components/Contact'
import { CtaBanner } from '../components/CtaBanner'
import { Footer } from '../components/Footer'
import { Gallery } from '../components/Gallery'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { LogoCta } from '../components/LogoCta'
import { MapSection } from '../components/MapSection'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { TopBar } from '../components/TopBar'

/* Machina — industrial/manufacturing one-pager, recreation of the
   reference design. Section order (1:1): top bar → nav → hero → about →
   gallery → categories → services → CTA banner → testimonials → enquiry +
   form → blog → map → logo CTA → footer, inside the twin's `min-h-screen
   bg-white font-sans text-body` wrapper.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the
   eight client components (`Header` — menu/dropdown/search state,
   `SearchOverlay` — Escape effect, `Hero` — slide + video state,
   `VideoModal` — Escape effect, `About` — count-up, `Testimonials` —
   slider state, `Contact` — zod form state, `Footer` — newsletter
   submit), exactly like the twin's component tree. Every other file has
   no client-only APIs and stays a server component. */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-body">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Categories />
        <Services />
        <CtaBanner />
        <Testimonials />
        <Contact />
        <Blog />
        <MapSection />
        <LogoCta />
      </main>
      <Footer />
    </div>
  )
}
