import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { Discount } from '../components/Discount'
import { Features } from '../components/Features'
import { Testimonials } from '../components/Testimonials'
import { BigQuote } from '../components/BigQuote'
import { Footer } from '../components/Footer'

/**
 * Halcyon — spa & wellness landing page. Section order matches the React
 * twin 1:1: navbar → hero → about → services → discount → features →
 * testimonials → big quote → footer. The twin's `App` held no shared state
 * (its only effect set `document.title`), so this page is a plain server
 * component; the title lives in the `metadata` export of `layout.tsx`.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Discount />
        <Features />
        <Testimonials />
        <BigQuote />
      </main>
      <Footer />
    </div>
  )
}
