import { About } from '../components/About'
import { Blog } from '../components/Blog'
import { Brands } from '../components/Brands'
import { CtaBand } from '../components/CtaBand'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Portfolio } from '../components/Portfolio'
import { Services } from '../components/Services'
import { Team } from '../components/Team'
import { Testimonials } from '../components/Testimonials'

/**
 * One page in the reference's band order: the sticky navbar, the hero, the
 * client strip, the services, the about band with its stats, the portfolio,
 * the team, the testimonials, the estimate CTA, the blog, and the footer
 * (`#contact`).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Brands />
        <Services />
        <About />
        <Portfolio />
        <Team />
        <Testimonials />
        <CtaBand />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
