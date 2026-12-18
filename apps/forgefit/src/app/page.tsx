import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Counters } from '../components/Counters'
import { Programs } from '../components/Programs'
import { Schedule } from '../components/Schedule'
import { Trainers } from '../components/Trainers'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'
import { Faq } from '../components/Faq'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the fixed Navbar (banner), then the
 * ten sections inside main, then the footer. The document title lives in the
 * `metadata` export of `src/app/layout.tsx` (static export has no runtime
 * `document.title` effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main>
        <Hero />
        <Counters />
        <Programs />
        <Schedule />
        <Trainers />
        <Pricing />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
