import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { About } from '../components/About'
import { Events } from '../components/Events'
import { Ministries } from '../components/Ministries'
import { Sermons } from '../components/Sermons'
import { Stories } from '../components/Stories'
import { CtaBanner } from '../components/CtaBanner'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: fixed header with the dark-mode
 * toggle, dark congregation hero with the "Join Us This Week" card,
 * services, about, events, ministries, sermons, stories of faith, the
 * purple CTA banner and the footer.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Events />
        <Ministries />
        <Sermons />
        <Stories />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
