import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Gallery } from '../components/Gallery'
import { GetReady } from '../components/GetReady'
import { Testimonials } from '../components/Testimonials'
import { Stories } from '../components/Stories'
import { Newsletter } from '../components/Newsletter'
import { Footer } from '../components/Footer'

/**
 * Wedlock — wedding & event planner landing page. Section order matches
 * the React twin 1:1: navbar → hero → services → gallery → get-ready
 * strip → testimonials → wedding stories → newsletter → footer. The
 * twin's `App` held no shared state (its only effect set
 * `document.title`), so this page is a plain server component; the title
 * lives in the `metadata` export of `layout.tsx`.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <GetReady />
        <Testimonials />
        <Stories />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
