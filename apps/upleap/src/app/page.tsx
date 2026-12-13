import { Brands } from '../components/Brands'
import { FeatureTiles } from '../components/FeatureTiles'
import { Features } from '../components/Features'
import { FeaturesSpecs } from '../components/FeaturesSpecs'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Impress } from '../components/Impress'
import { Navbar } from '../components/Navbar'
import { Pricing } from '../components/Pricing'
import { Splits } from '../components/Splits'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * features intro, the feature tiles, the three splits, the feature specs,
 * the pricing grid, the client brands, the impress band, and the footer
 * (`#contact`).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <FeatureTiles />
        <Splits />
        <FeaturesSpecs />
        <Pricing />
        <Brands />
        <Impress />
      </main>
      <Footer />
    </div>
  )
}
