import { Blog } from '../components/Blog'
import { Brands } from '../components/Brands'
import { CaseStudies } from '../components/CaseStudies'
import { CompanySupport } from '../components/CompanySupport'
import { Counters } from '../components/Counters'
import { CtaBanner } from '../components/CtaBanner'
import { Faq } from '../components/Faq'
import { FeaturedCases } from '../components/FeaturedCases'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { HeroSlider } from '../components/HeroSlider'
import { Pricing } from '../components/Pricing'
import { Team } from '../components/Team'
import { Testimonials } from '../components/Testimonials'
import { TopServices } from '../components/TopServices'
import { VideoIntro } from '../components/VideoIntro'
import { WantToWork } from '../components/WantToWork'

/* Consilio — a corporate consulting landing page. Section order mirrors the
   source template 1:1: header → hero slider → top services → company support
   split → video intro → featured case studies → case studies → CTA banner →
   testimonials → counters → team → pricing → FAQ → want-to-work → blog →
   brands → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html <title> is expressed as metadata); all
   interactive state stays inside the six client components (`Header` —
   dark mode + dropdowns + mobile menu, `HeroSlider` — slide index +
   interval, `Testimonials` — slide index, `Pricing` — billing toggle,
   `Faq` — accordion, `Footer` — newsletter form), exactly like the twin's
   component tree. Every other file has no client-only APIs and renders at
   build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-body transition-colors dark:bg-gray-950">
      <Header />
      <main className="flex-1">
        <HeroSlider />
        <TopServices />
        <CompanySupport />
        <VideoIntro />
        <FeaturedCases />
        <CaseStudies />
        <CtaBanner />
        <Testimonials />
        <Counters />
        <Team />
        <Pricing />
        <Faq />
        <WantToWork />
        <Blog />
        <Brands />
      </main>
      <Footer />
    </div>
  )
}
