import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Menu } from '../components/Menu'
import { Story } from '../components/Story'
import { Process } from '../components/Process'
import { Shop } from '../components/Shop'
import { Testimonials } from '../components/Testimonials'
import { Newsletter } from '../components/Newsletter'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky navbar with the
 * dark-mode toggle (the page starts light, matching the reference), hero,
 * drink menu, story stats, roasting process, shop band, testimonials,
 * newsletter signup, and the footer with the Component Dock credit.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Menu />
        <Story />
        <Process />
        <Shop />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
