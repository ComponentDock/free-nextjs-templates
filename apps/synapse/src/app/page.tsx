import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { HowItWorks } from '../components/HowItWorks'
import { CtaSplit } from '../components/CtaSplit'
import { Screenshots } from '../components/Screenshots'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'
import { Impress } from '../components/Impress'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * how-it-works tiles, a CTA split, the screenshots, an inverted CTA
 * split, pricing, testimonials, a final CTA split, the impress band, and
 * the footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <CtaSplit />
        <Screenshots />
        <CtaSplit inverted />
        <Pricing />
        <Testimonials />
        <CtaSplit />
        <Impress />
      </main>
      <Footer />
    </div>
  )
}
