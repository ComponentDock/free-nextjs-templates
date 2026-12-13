import { AppSplit } from '../components/AppSplit'
import { Blog } from '../components/Blog'
import { Contact } from '../components/Contact'
import { Download } from '../components/Download'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Pricing } from '../components/Pricing'
import { Screenshots } from '../components/Screenshots'
import { Team } from '../components/Team'
import { Testimonials } from '../components/Testimonials'
import { Video } from '../components/Video'
import { Work } from '../components/Work'

/**
 * One page in the reference's band order: the navbar, the hero, features,
 * the app split, the video band, the how-it-works steps, screenshots,
 * testimonials, the download CTAs, the team, pricing, the blog, the
 * contact section, and the footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <AppSplit />
        <Video />
        <Work />
        <Screenshots />
        <Testimonials />
        <Download />
        <Team />
        <Pricing />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
