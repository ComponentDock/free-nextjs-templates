import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Stats } from '../components/Stats'
import { Services } from '../components/Services'
import { Team } from '../components/Team'
import { WhyUs } from '../components/WhyUs'
import { Results } from '../components/Results'
import { Testimonials } from '../components/Testimonials'
import { Insurance } from '../components/Insurance'
import { Cta } from '../components/Cta'
import { Faq } from '../components/Faq'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: sticky navbar with the
 * dark-mode toggle (the page starts light, matching the reference), hero,
 * stats strip, services, team, why us, results, testimonials carousel,
 * insurance plans, emergency CTA, FAQ accordion, booking form, and the
 * footer with the Component Dock credit.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <Team />
        <WhyUs />
        <Results />
        <Testimonials />
        <Insurance />
        <Cta />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
