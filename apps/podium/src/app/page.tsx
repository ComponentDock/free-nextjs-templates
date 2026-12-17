import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Speakers } from '../components/Speakers'
import { Schedule } from '../components/Schedule'
import { Tickets } from '../components/Tickets'
import { Sponsors } from '../components/Sponsors'
import { Venue } from '../components/Venue'
import { CtaBanner } from '../components/CtaBanner'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: transparent fixed header with the
 * dark-mode toggle, aurora hero with the countdown, speakers, three-day
 * schedule, tickets, sponsors, venue, the dark CTA banner and the footer.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-500 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Speakers />
        <Schedule />
        <Tickets />
        <Sponsors />
        <Venue />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
