import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Projects } from '../components/Projects'
import { Services } from '../components/Services'
import { ServicesBanner } from '../components/ServicesBanner'
import { Gallery } from '../components/Gallery'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the translucent header over the
 * hero, the about band with counters, the filterable project portfolio, the
 * service grid, the red services call-out, the apartment gallery, the blog
 * teasers, and the footer (which doubles as the `#contact` target).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <ServicesBanner />
        <Gallery />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
