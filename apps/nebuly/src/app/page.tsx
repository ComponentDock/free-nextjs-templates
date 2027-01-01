import { Blog } from '../components/Blog'
import { Counters } from '../components/Counters'
import { Cta } from '../components/Cta'
import { Domain } from '../components/Domain'
import { Faq } from '../components/Faq'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Partner } from '../components/Partner'
import { Pricing } from '../components/Pricing'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'

/* Nebuly — single-page cloud services & domain hosting landing:
   header → hero → partner strip → domain search → cloud services →
   feature row → counter band → CTA strip → FAQ → pricing → testimonials →
   blog → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html <title> is expressed as metadata); all
   interactive state stays inside the four client components (`Header` —
   scroll + mobile menu state + Escape listener, `Domain` — form state +
   zod validation, `Faq` — accordion state, `Testimonials` — carousel
   state), exactly like the twin's component tree. Every other file has no
   client-only APIs and renders at build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-gray-600">
      <Header />
      <main className="flex-1">
        <Hero />
        <Partner />
        <Domain />
        <Services />
        <Features />
        <Counters />
        <Cta />
        <Faq />
        <Pricing />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
