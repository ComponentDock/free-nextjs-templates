import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Features } from '../components/Features'
import { AboutSplit } from '../components/AboutSplit'
import { WhoCanUse } from '../components/WhoCanUse'
import { MobileSplit } from '../components/MobileSplit'
import { Pricing } from '../components/Pricing'
import { CTA } from '../components/CTA'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * feature tiles, the about split, the who-can-use cards, the mobile
 * split, the pricing plans, the call to action, and the footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <AboutSplit />
        <WhoCanUse />
        <MobileSplit />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
