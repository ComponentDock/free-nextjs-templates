import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Gallery } from '../components/Gallery'
import { Features } from '../components/Features'
import { Testimonials } from '../components/Testimonials'
import { Cta } from '../components/Cta'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the sticky navbar with the
 * dark-mode toggle, the photo hero, the services grid, the recent-works
 * gallery, the feature cards, the testimonial band, the dark quote
 * call-to-action, the blog band, and the dark footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <Gallery />
        <Features />
        <Testimonials />
        <Cta />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
