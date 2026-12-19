import { AnnouncementBar } from '../components/AnnouncementBar'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { TrustBar } from '../components/TrustBar'
import { FeaturedProducts } from '../components/FeaturedProducts'
import { Categories } from '../components/Categories'
import { NewArrivals } from '../components/NewArrivals'
import { SeasonSale } from '../components/SeasonSale'
import { Testimonials } from '../components/Testimonials'
import { Newsletter } from '../components/Newsletter'
import { Footer } from '../components/Footer'
import { CookieBanner } from '../components/CookieBanner'
import { BackToTop } from '../components/BackToTop'

/**
 * One page in the reference's band order: the announcement strip, then the
 * sticky header (banner), then the sections inside `main#main` (preceded by
 * the skip link), then the footer, the cookie-consent region and the
 * back-to-top control. The document title lives in the `metadata` export of
 * `src/app/layout.tsx` (static export has no runtime `document.title`
 * effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <AnnouncementBar />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustBar />
        <FeaturedProducts />
        <Categories />
        <NewArrivals />
        <SeasonSale />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <CookieBanner />
      <BackToTop />
    </div>
  )
}
