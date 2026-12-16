import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Cta } from '../components/Cta'
import { Stats } from '../components/Stats'
import { Projects } from '../components/Projects'
import { Team } from '../components/Team'
import { Blog } from '../components/Blog'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: transparent navbar with the
 * dark-mode toggle (the page starts light, matching the reference), photo
 * hero, three service cards, green CTA band, stats band, projects gallery,
 * team, blog, contact cards, and the charcoal footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Cta />
        <Stats />
        <Projects />
        <Team />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
