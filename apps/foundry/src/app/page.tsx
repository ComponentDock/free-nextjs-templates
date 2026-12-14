import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Welcome } from '../components/Welcome'
import { Work } from '../components/Work'
import { Counters } from '../components/Counters'
import { Services } from '../components/Services'
import { Blog } from '../components/Blog'
import { Engineers } from '../components/Engineers'
import { Testimonials } from '../components/Testimonials'
import { Newsletter } from '../components/Newsletter'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar, the dark photo
 * hero slider, the welcome split, the done-projects grid, the counters band,
 * the services grid, the blog cards, the engineers, the client quotes, the
 * newsletter band, and the charcoal footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Welcome />
        <Work />
        <Counters />
        <Services />
        <Blog />
        <Engineers />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
