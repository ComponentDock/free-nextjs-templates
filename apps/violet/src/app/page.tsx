import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Features } from '../components/Features'
import { Testimonials } from '../components/Testimonials'
import { Team } from '../components/Team'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * feature cards, the testimonials, the team, the contact band, and the
 * footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
