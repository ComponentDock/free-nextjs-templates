import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Expertise } from '../components/Expertise'
import { Projects } from '../components/Projects'
import { Experience } from '../components/Experience'
import { Testimonials } from '../components/Testimonials'
import { Faq } from '../components/Faq'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky navbar with the dark-mode
 * toggle (the page starts light, matching the reference), hero, about,
 * expertise, featured work, career timeline, testimonials, FAQ accordion
 * (first item open), contact form, and the footer with the Component Dock
 * credit.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Experience />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
