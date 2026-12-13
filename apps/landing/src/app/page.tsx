import { About } from '../components/About'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * feature cards, the about split, and the footer (`#contact`).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <About />
      </main>
      <Footer />
    </div>
  )
}
