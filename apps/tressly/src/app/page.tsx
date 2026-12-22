import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { AboutTressly } from '../components/AboutTressly'
import { Experience } from '../components/Experience'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the fixed header
 * (navbar), the sections inside `main`, then the footer. The document
 * title lives in the `metadata` export of `src/app/layout.tsx` (static
 * export has no runtime `document.title` effect). The React twin has no
 * skip link and no `main` id — neither is added.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <AboutTressly />
        <Experience />
      </main>
      <Footer />
    </div>
  )
}
