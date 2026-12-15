import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Divider } from '../components/Divider'
import { Projects } from '../components/Projects'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { Counters } from '../components/Counters'
import { Blog } from '../components/Blog'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar with the
 * dark-mode toggle, the photo hero, the gold divider band, the project
 * gallery, the service cards, the testimonial figure, the counter tiles,
 * the blog grid, the gold CTA band, and the dark footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Divider />
        <Projects />
        <Services />
        <Testimonials />
        <Counters />
        <Blog />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
