import { About } from '../components/About'
import { Clients } from '../components/Clients'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Opportunity } from '../components/Opportunity'
import { Pricing } from '../components/Pricing'
import { Reviews } from '../components/Reviews'
import { Subscribe } from '../components/Subscribe'

/**
 * One page in the reference's band order: the navbar, the hero, the feature
 * tiles, the two split sections, the pricing grid, the review carousel, the
 * subscribe band, the client strip, and the footer (`#contact`).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <About />
        <Opportunity />
        <Pricing />
        <Reviews />
        <Subscribe />
        <Clients />
      </main>
      <Footer />
    </div>
  )
}
