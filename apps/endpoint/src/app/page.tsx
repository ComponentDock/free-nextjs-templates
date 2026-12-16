import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Stats } from '../components/Stats'
import { Features } from '../components/Features'
import { Testimonials } from '../components/Testimonials'
import { Contact } from '../components/Contact'
import { Faq } from '../components/Faq'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky header navbar with the
 * dark-mode toggle (the page starts light, matching the reference), hero
 * with the terminal window, stats band, features, testimonials carousel,
 * contact form, FAQ accordion (closed initially), CTA band, and the
 * footer with the Component Dock credit.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Features />
        <Testimonials />
        <Contact />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
