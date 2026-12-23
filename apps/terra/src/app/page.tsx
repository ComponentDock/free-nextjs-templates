import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Services } from '../components/Services'
import { Featured } from '../components/Featured'
import { Stats } from '../components/Stats'
import { Team } from '../components/Team'
import { Gallery } from '../components/Gallery'
import { Pricing } from '../components/Pricing'
import { Appointment } from '../components/Appointment'
import { Testimony } from '../components/Testimony'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar (client — the dark
 * toggle + mobile-menu state live there), the twelve sections inside
 * `main`, then the dark footer. The document title lives in the `metadata`
 * export of `src/app/layout.tsx` (static export has no runtime
 * `document.title` effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Featured />
        <Stats />
        <Team />
        <Gallery />
        <Pricing />
        <Appointment />
        <Testimony />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
