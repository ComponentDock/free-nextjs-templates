import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Projects } from '../components/Projects'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar with the
 * dark-mode toggle, the paper hero, the about band (photo wash, stat
 * counters, feature cards), the projects gallery, and the black footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}
