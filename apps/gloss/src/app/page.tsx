import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { Projects } from '../components/Projects'
import { Blog } from '../components/Blog'
import { Shop } from '../components/Shop'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar (client — the dark
 * toggle + mobile-menu state live there), the seven sections inside
 * `main`, then the ink footer. The document title lives in the `metadata`
 * export of `src/app/layout.tsx` (static export has no runtime
 * `document.title` effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Blog />
        <Shop />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
