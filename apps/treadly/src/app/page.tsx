import { PromoBar } from '../components/PromoBar'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { CategoryGrid } from '../components/CategoryGrid'
import { FeaturedProducts } from '../components/FeaturedProducts'
import { ServiceBar } from '../components/ServiceBar'
import { NewArrivals } from '../components/NewArrivals'
import { Testimonials } from '../components/Testimonials'
import { AppCta } from '../components/AppCta'
import { Newsletter } from '../components/Newsletter'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the promo strip and the sticky
 * header (banner), then the sections inside `main`, then the footer. The
 * document title lives in the `metadata` export of `src/app/layout.tsx`
 * (static export has no runtime `document.title` effect). The reference
 * page has no skip link and no `main` id — neither is added here.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <PromoBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <FeaturedProducts />
        <ServiceBar />
        <NewArrivals />
        <Testimonials />
        <AppCta />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
