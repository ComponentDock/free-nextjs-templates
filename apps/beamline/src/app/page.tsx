import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Process } from '../components/Process'
import { Quote } from '../components/Quote'
import { Stats } from '../components/Stats'
import { Projects } from '../components/Projects'
import { Testimonials } from '../components/Testimonials'
import { Pricing } from '../components/Pricing'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar, the dark photo
 * hero, the green process band, the quote form beside the about column, the
 * stats band, the projects grid, the client quotes, the pricing plans, the
 * blog cards, and the charcoal footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Process />
        <Quote />
        <Stats />
        <Projects />
        <Testimonials />
        <Pricing />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
