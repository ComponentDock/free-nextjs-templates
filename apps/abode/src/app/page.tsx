import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { Projects } from '../components/Projects'
import { WhyUs } from '../components/WhyUs'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar, the photo
 * hero, the about split, the service cards, the featured project, the
 * why-us reasons, and the deep-navy footer (which doubles as the
 * `#contact` target).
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
        <WhyUs />
      </main>
      <Footer />
    </div>
  )
}
