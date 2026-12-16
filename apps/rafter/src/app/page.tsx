import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Furniture } from '../components/Furniture'
import { Projects } from '../components/Projects'
import { Features } from '../components/Features'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky charcoal navbar with the
 * dark-mode toggle (the page starts light, matching the reference), photo
 * hero, furniture grid, project gallery, features band, blog cards, and the
 * charcoal footer with the contact anchor.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Furniture />
        <Projects />
        <Features />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
