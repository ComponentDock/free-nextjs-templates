import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Stats } from '../components/Stats'
import { Features } from '../components/Features'
import { Testimonials } from '../components/Testimonials'
import { Faq } from '../components/Faq'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky navbar with the
 * dark-mode toggle (the page starts light, matching the reference), dark
 * hero with the terminal mockup, id-less stats band, features grid,
 * testimonials, FAQ accordion, gradient CTA, and the footer with the
 * Component Dock credit.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Features />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
