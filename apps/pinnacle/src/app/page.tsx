import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Overview } from '../components/Overview'
import { Portfolio } from '../components/Portfolio'
import { Estimate } from '../components/Estimate'
import { Testimonials } from '../components/Testimonials'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: transparent navbar with the
 * dark-mode toggle (the page starts dark, matching the navy design), hero
 * carousel, about with the 26 badge, dark stats band, portfolio with the
 * load-more reveal, yellow estimate CTA, testimonials, and the navy footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink transition-colors dark:bg-night dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Overview />
        <Portfolio />
        <Estimate />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
