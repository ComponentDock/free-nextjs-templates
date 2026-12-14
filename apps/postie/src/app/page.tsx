import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { HowItWorks } from '../components/HowItWorks'
import { Features } from '../components/Features'
import { Testimonials } from '../components/Testimonials'
import { Pricing } from '../components/Pricing'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * about points, the how-it-works process, the feature cards, the
 * testimonials, the pricing plans, and the footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
