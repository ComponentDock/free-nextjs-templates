import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Concept } from '../components/Concept'
import { Features } from '../components/Features'
import { FunFacts } from '../components/FunFacts'
import { Testimonials } from '../components/Testimonials'
import { Projects } from '../components/Projects'
import { ClientsLogo } from '../components/ClientsLogo'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the absolute navbar over the
 * photo hero, the concept split, the feature list, the quick-facts strip,
 * the testimonial card, the project gallery, the client wordmarks, and the
 * coal footer (which doubles as the `#contact` target).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Concept />
        <Features />
        <FunFacts />
        <Testimonials />
        <Projects />
        <ClientsLogo />
      </main>
      <Footer />
    </div>
  )
}
