import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { CounterBand } from '../components/CounterBand'
import { Services } from '../components/Services'
import { QuoteBand } from '../components/QuoteBand'
import { Portfolio } from '../components/Portfolio'
import { Testimonials } from '../components/Testimonials'
import { Pricing } from '../components/Pricing'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky charcoal navbar with the
 * dark-mode toggle (the page starts light, matching the reference), photo
 * hero slider, counter band, services grid, quote CTA band, portfolio
 * grid, testimonials, pricing table, and the charcoal footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CounterBand />
        <Services />
        <QuoteBand />
        <Portfolio />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
