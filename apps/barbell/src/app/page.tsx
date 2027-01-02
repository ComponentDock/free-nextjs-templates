import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Booking } from '../components/Booking'
import { Services } from '../components/Services'
import { Quote } from '../components/Quote'
import { Lifestyle } from '../components/Lifestyle'
import { Boxes } from '../components/Boxes'
import { CallToAction } from '../components/CallToAction'
import { MapSection } from '../components/MapSection'
import { Footer } from '../components/Footer'

/* Barbell — a gym & CrossFit landing page. Section order mirrors the
   source template 1:1: header → hero carousel → booking strip →
   services → client quote → lifestyle → boxes → CTA → map → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime
   `document.title` — the twin's `useEffect(document.title = …)` is
   expressed as metadata); the interactive state lives inside the three
   client components (Header — mobile menu + search overlay, Hero —
   carousel index, Booking — form state), exactly like the twin's
   component tree. Every other file has no client-only APIs and renders
   at build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <Header />
      <main className="flex-1">
        <Hero />
        <Booking />
        <Services />
        <Quote />
        <Lifestyle />
        <Boxes />
        <CallToAction />
        <MapSection />
      </main>
      <Footer />
    </div>
  )
}
