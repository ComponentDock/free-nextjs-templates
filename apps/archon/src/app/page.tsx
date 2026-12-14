import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Mission } from '../components/Mission'
import { Services } from '../components/Services'
import { News } from '../components/News'
import { Testimonials } from '../components/Testimonials'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the photo hero,
 * the mission blocks with counters, the services grid, the news band,
 * the testimonial carousel, and the dark footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Mission />
        <Services />
        <News />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
