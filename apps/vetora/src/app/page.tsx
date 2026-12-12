import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Services } from '../components/Services'
import { Groomers } from '../components/Groomers'
import { Testimonials } from '../components/Testimonials'
import { Pricing } from '../components/Pricing'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Intro />
        <Services />
        <Groomers />
        <Testimonials />
        <Pricing />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
