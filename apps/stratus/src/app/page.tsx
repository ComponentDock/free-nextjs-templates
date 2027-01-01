import { Cta } from '../components/Cta'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Milestones } from '../components/Milestones'
import { Services } from '../components/Services'
import { Trust } from '../components/Trust'

/* Stratus — single-page web hosting & cloud services landing (measured from
   the reference design): header → hero → features → services →
   trust → milestones → CTA → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the two
   client components (`Header` — mobile menu state + Escape listener,
   `Hero` — slide state), exactly like the twin's component tree. Every
   other file has no client-only APIs and renders at build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-body">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <Services />
        <Trust />
        <Milestones />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
