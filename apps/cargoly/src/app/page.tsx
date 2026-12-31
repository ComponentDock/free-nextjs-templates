import { About } from '../components/About'
import { Blog } from '../components/Blog'
import { CtaBanner } from '../components/CtaBanner'
import { Deliveries } from '../components/Deliveries'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Process } from '../components/Process'
import { Quote } from '../components/Quote'
import { Services } from '../components/Services'

/* Cargoly — logistics/freight one-pager, recreation of the reference
   design. Section order (1:1): header → hero → about → services → CTA
   banner → delivery process → quote → recent deliveries → blog → footer,
   inside the twin's `min-h-screen bg-white font-sans text-body` wrapper.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the
   four client components (`Header` — mobile menu + Delivery dropdown,
   `Hero` — phone form submit, `Quote` — zod form state, `Footer` —
   newsletter submit), exactly like the twin's component tree. Every other
   file has no client-only APIs and stays a server component. */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-body">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <CtaBanner />
        <Process />
        <Quote />
        <Deliveries />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
