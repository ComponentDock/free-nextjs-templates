import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Steps } from '../components/Steps'
import { Vehicles } from '../components/Vehicles'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { DriverCta } from '../components/DriverCta'
import { Testimonials } from '../components/Testimonials'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky header (banner), the
 * sections inside `main`, then the footer. The document title lives in the
 * `metadata` export of `src/app/layout.tsx` (static export has no runtime
 * `document.title` effect). The React twin has no skip link and no `main`
 * id — neither is added.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Steps />
        <Vehicles />
        <About />
        <Services />
        <DriverCta />
        <Testimonials />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
