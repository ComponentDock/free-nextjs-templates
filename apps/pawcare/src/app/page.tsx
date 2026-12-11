import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { About } from '../components/About'
import { Testimonials } from '../components/Testimonials'
import { Team } from '../components/Team'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Team />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
