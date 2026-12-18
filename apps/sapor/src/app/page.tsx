import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Menu } from '../components/Menu'
import { Testimonials } from '../components/Testimonials'
import { Reservation } from '../components/Reservation'
import { Gallery } from '../components/Gallery'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: fixed navbar (its own banner
 * landmark), then hero, about, menu, testimonials, reservation and
 * gallery inside main, then the footer.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Testimonials />
        <Reservation />
        <Gallery />
      </main>
      <Footer />
    </div>
  )
}
