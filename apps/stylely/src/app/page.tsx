import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { Offers } from '../components/Offers'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'
import { Team } from '../components/Team'
import { Appointment } from '../components/Appointment'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the header
 * (navbar), the sections inside `main`, then the footer. The document
 * title lives in the `metadata` export of `src/app/layout.tsx` (static
 * export has no runtime `document.title` effect). The React twin has no
 * skip link and no `main` id — neither is added.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Offers />
        <Pricing />
        <Testimonials />
        <Team />
        <Appointment />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
