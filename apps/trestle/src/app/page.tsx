import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Studio } from '../components/Studio'
import { Services } from '../components/Services'
import { Cta } from '../components/Cta'
import { Milestones } from '../components/Milestones'
import { Projects } from '../components/Projects'
import { Clients } from '../components/Clients'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar with its top
 * bar, the light hero, the studio intro, the services grid, the dark CTA,
 * the milestone stats, the filterable project grid, the client strip, and
 * the dark footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Studio />
        <Services />
        <Cta />
        <Milestones />
        <Projects />
        <Clients />
      </main>
      <Footer />
    </div>
  )
}
