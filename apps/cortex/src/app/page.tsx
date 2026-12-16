import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Features } from '../components/Features'
import { SocialProof } from '../components/SocialProof'
import { Contact } from '../components/Contact'
import { Faq } from '../components/Faq'
import { CtaBand } from '../components/CtaBand'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky navbar with the dark-mode
 * toggle (the page starts light, matching the reference), dark hero with the
 * badge, stats strip and Python code panel, feature cards, testimonials,
 * validated contact form, FAQ accordion (first item open), id-less CTA band,
 * and the footer with the Component Dock credit.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <SocialProof />
        <Contact />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
