import { About } from '../components/About'
import { CaseStudies } from '../components/CaseStudies'
import { Cta } from '../components/Cta'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Industries } from '../components/Industries'
import { Navbar } from '../components/Navbar'
import { Services } from '../components/Services'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * services, the feature tiles, the industries, the call-to-action band,
 * the about section, the case studies, and the footer (`#contact`).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Features />
        <Industries />
        <Cta />
        <About />
        <CaseStudies />
      </main>
      <Footer />
    </div>
  )
}
