import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { About } from '../components/About'
import { Counters } from '../components/Counters'
import { Team } from '../components/Team'
import { VideoBand } from '../components/VideoBand'
import { Gallery } from '../components/Gallery'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'
import { AppointmentForm } from '../components/AppointmentForm'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the absolute-over-hero header
 * (navbar), the sections inside `main`, then the footer. The document title
 * lives in the `metadata` export of `src/app/layout.tsx` (static export has
 * no runtime `document.title` effect). The React twin has no skip link and
 * no `main` id — neither is added.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Counters />
        <Team />
        <VideoBand />
        <Gallery />
        <Pricing />
        <Testimonials />
        <AppointmentForm />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
