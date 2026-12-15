import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Projects } from '../components/Projects'
import { Testimonials } from '../components/Testimonials'
import { CallToAction } from '../components/CallToAction'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar, the split photo
 * hero, the six service cards, the project gallery, the testimonial cards,
 * the coal call-to-action banner, and the footer (which doubles as the
 * `#contact` target).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Projects />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
