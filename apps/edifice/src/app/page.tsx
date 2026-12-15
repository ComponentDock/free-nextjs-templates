import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Features } from '../components/Features'
import { Projects } from '../components/Projects'
import { Facts } from '../components/Facts'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar, the full-bleed
 * photo hero, the three feature icons, the project gallery, the coal facts
 * band, the service cards, the testimonial carousel, the blog cards, and the
 * footer (which doubles as the `#contact` target).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Projects />
        <Facts />
        <Services />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
