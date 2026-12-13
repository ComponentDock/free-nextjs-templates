import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Showcase } from '../components/Showcase'
import { CtaBand } from '../components/CtaBand'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the full-viewport
 * hero, the home-page variant showcase, the purchase CTA band, and the
 * dark footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Showcase />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
