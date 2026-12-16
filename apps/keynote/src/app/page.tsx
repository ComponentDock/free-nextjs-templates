import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Speakers } from '../components/Speakers'
import { Tracks } from '../components/Tracks'
import { Schedule } from '../components/Schedule'
import { Tickets } from '../components/Tickets'
import { Sponsors } from '../components/Sponsors'
import { Venue } from '../components/Venue'
import { Faq } from '../components/Faq'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky navbar with the dark-mode
 * toggle (the page starts light, matching the reference), dark hero with the
 * date badge, countdown and stats row, speakers, tracks, dark schedule,
 * ticket tiers, dark sponsors, venue, FAQ accordion (first item open), and
 * the footer with the Component Dock credit.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <Speakers />
        <Tracks />
        <Schedule />
        <Tickets />
        <Sponsors />
        <Venue />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
