import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Features } from '../components/Features'
import { Services } from '../components/Services'
import { Projects } from '../components/Projects'
import { Newsletter } from '../components/Newsletter'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar with the
 * dark-mode toggle, the photo hero, the black numbered-features band,
 * the services cards, the photo-band project gallery, the validating
 * newsletter band, and the light footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Services />
        <Projects />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
