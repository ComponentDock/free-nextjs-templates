import { Navbar } from '../components/Navbar'
import { Portfolio } from '../components/Portfolio'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the brand header + dark
 * navbar with the dark-mode toggle, the twelve-project portfolio
 * grid, and the footer with the link columns and copyright bar.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Portfolio />
      </main>
      <Footer />
    </div>
  )
}
