import { Ticker } from '../components/Ticker'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Stats } from '../components/Stats'
import { Features } from '../components/Features'
import { Markets } from '../components/Markets'
import { Security } from '../components/Security'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'
import { Faq } from '../components/Faq'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the ticker + sticky header banner,
 * then the ten sections inside main, then the footer. The document title
 * lives in the `metadata` export of `src/app/layout.tsx` (static export has
 * no runtime `document.title` effect).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Ticker />
      <header className="sticky top-0 z-50">
        <Navbar />
      </header>
      <main className="flex-1">
        <Hero />
        <Stats />
        <Features />
        <Markets />
        <Security />
        <Pricing />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
