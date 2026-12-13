import { About } from '../components/About'
import { Blog } from '../components/Blog'
import { Brands } from '../components/Brands'
import { FeatureBand } from '../components/FeatureBand'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Pricing } from '../components/Pricing'
import { Services } from '../components/Services'
import { Stats } from '../components/Stats'

/**
 * One page in the reference's band order: the navbar, the hero, the three
 * service cards, the feature tiles, the dark feature band, the pricing grid,
 * the stats split, the blog posts, the client strip, and the footer
 * (`#contact`).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <FeatureBand />
        <Pricing />
        <Stats />
        <Blog />
        <Brands />
      </main>
      <Footer />
    </div>
  )
}
