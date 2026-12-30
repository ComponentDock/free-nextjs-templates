import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { About } from '../components/About'
import { Causes } from '../components/Causes'
import { CtaBand } from '../components/CtaBand'
import { Events } from '../components/Events'
import { BlogSection } from '../components/BlogSection'
import { Clients } from '../components/Clients'
import { Footer } from '../components/Footer'

/* Caritas — single-page charity landing. Section order matches the React
   twin's `App.tsx` 1:1: transparent header over the photo hero → services →
   about → causes → CTA band → events → blog → clients → footer, plus the
   repo-standard Component Dock credit.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   effect — the twin's title effect is expressed as metadata); all
   interactive state (header dropdowns + mobile panel, newsletter form)
   stays inside the two client components (`Header`, `Footer`), exactly like
   the twin's component tree. Every other section has no client-only APIs
   and stays a server component. */

export default function Page() {
  return (
    <div className="font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Causes />
        <CtaBand />
        <Events />
        <BlogSection />
        <Clients />
      </main>
      <Footer />
    </div>
  )
}
