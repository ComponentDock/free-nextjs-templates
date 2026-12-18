import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Features } from '../components/Features'
import { Calculator } from '../components/Calculator'
import { Testimonials } from '../components/Testimonials'
import { Cta } from '../components/Cta'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky Navbar (banner), then
 * the seven sections inside main, then the footer. The document title lives
 * in the `metadata` export of `src/app/layout.tsx` (static export has no
 * runtime `document.title` effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <Calculator />
        <Testimonials />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
