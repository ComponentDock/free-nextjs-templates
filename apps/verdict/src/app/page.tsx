import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { PracticeAreas } from '../components/PracticeAreas'
import { Legacy } from '../components/Legacy'
import { Attorneys } from '../components/Attorneys'
import { Testimonials } from '../components/Testimonials'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky Navbar (banner), then
 * the six sections inside main, then the footer. The document title lives in
 * the `metadata` export of `src/app/layout.tsx` (static export has no
 * runtime `document.title` effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main>
        <Hero />
        <PracticeAreas />
        <Legacy />
        <Attorneys />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
