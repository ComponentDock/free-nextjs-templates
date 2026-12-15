import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { Projects } from '../components/Projects'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar with the
 * dark-mode toggle, the hero + mission band, the staggered services
 * grid, the testimonial carousel, the project gallery, and the light
 * footer that doubles as the contact anchor.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Testimonials />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}
