import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { DomainPricing } from '../components/DomainPricing'
import { WhyChooseUs } from '../components/WhyChooseUs'
import { Pricing } from '../components/Pricing'
import { SplitFeatures } from '../components/SplitFeatures'
import { Footer } from '../components/Footer'

/* Serverly — web hosting landing, recreation of the reference design.
   Section order (1:1): header → hero with domain search → domain
   pricing strip → why choose us → pricing plans → both split feature
   sections → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state (header scroll + mobile menu, the
   domain-search form) stays inside the two client components
   (`Header`, `Hero`), exactly like the twin's component tree. Every
   other section has no client-only APIs and stays a server
   component. */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-navy-900">
      <Header />
      <main className="flex-1">
        <Hero />
        <DomainPricing />
        <WhyChooseUs />
        <Pricing />
        <SplitFeatures />
      </main>
      <Footer />
    </div>
  )
}
