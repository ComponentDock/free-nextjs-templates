import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Stats } from '../components/Stats'
import { Services } from '../components/Services'
import { Projects } from '../components/Projects'
import { Results } from '../components/Results'
import { Process } from '../components/Process'
import { About } from '../components/About'
import { Testimonials } from '../components/Testimonials'
import { Contact } from '../components/Contact'
import { Faq } from '../components/Faq'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky navbar with the
 * dark-mode toggle (the page starts light, matching the reference), hero,
 * stats strip, services, projects portfolio, before/after results, process
 * steps, about, testimonials carousel, quote request form, FAQ accordion,
 * amber CTA band, and the footer with the Component Dock credit.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <Projects />
        <Results />
        <Process />
        <About />
        <Testimonials />
        <Contact />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
