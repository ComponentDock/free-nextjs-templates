import { About } from '../components/About'
import { Articles } from '../components/Articles'
import { Contact } from '../components/Contact'
import { Faq } from '../components/Faq'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { OfferCards } from '../components/OfferCards'
import { Pricing } from '../components/Pricing'
import { ServiceCards } from '../components/ServiceCards'
import { Team } from '../components/Team'
import { Testimonials } from '../components/Testimonials'
import { TopBar } from '../components/TopBar'
import { WhyUs } from '../components/WhyUs'

/* Haulage — single-page logistics & cargo one-pager, recreation of the
   reference design. Section order (1:1): top bar → navbar → hero →
   service image cards → What We Offer → About Us → video/counters →
   Our Staff → Pricing → FAQ → Why Us → Happy Clients → Articles →
   Contact → footer, inside the twin's `flex min-h-screen flex-col
   bg-white font-sans text-smoke` wrapper with the `main flex-1` landmark.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the
   five client components (`Navbar` — scroll listener + mobile menu,
   `Hero` — tracking form state, `About` — counter hooks + video modal,
   `Contact` — form state, `Footer` — newsletter state), exactly like
   the twin's component tree. Every other file has no client-only APIs
   and stays a server component. */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-smoke">
      <main className="flex-1">
        <TopBar />
        <Navbar />
        <Hero />
        <ServiceCards />
        <OfferCards />
        <About />
        <Team />
        <Pricing />
        <Faq />
        <WhyUs />
        <Testimonials />
        <Articles />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
