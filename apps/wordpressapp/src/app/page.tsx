import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Features } from '../components/Features'
import { AppSplit } from '../components/AppSplit'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * feature grid, the device showcase split, and the footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <AppSplit />
      </main>
      <Footer />
    </div>
  )
}
