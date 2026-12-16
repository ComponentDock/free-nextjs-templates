import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { Projects } from '../components/Projects'
import { Testimonials } from '../components/Testimonials'
import { Clients } from '../components/Clients'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar with the
 * split left/right links and dark-mode toggle, the photo hero, the
 * welcome band, the three service cards, the six-card project gallery,
 * the testimonial carousel, the client logo strip, the blog grid, and
 * the charcoal footer with the newsletter form.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Projects />
        <Testimonials />
        <Clients />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
