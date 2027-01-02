import { CtaBanner } from '../components/CtaBanner'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Portfolio } from '../components/Portfolio'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { About } from '../components/About'

/* Forge — a creative agency landing page. Section order mirrors the
   source template 1:1: header → hero → who we are → portfolio → services
   → testimonial → CTA → footer.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` — the twin's index.html
   <title> is expressed as metadata); all interactive state stays inside the
   three client components (`Header` — dropdown + mobile menu, `Hero` —
   video lightbox, `Testimonials` — carousel), exactly like the twin's
   component tree. Every other file has no client-only APIs and renders at
   build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-body">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
