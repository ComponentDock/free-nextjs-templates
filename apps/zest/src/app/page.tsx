import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Demos } from '../components/Demos'
import { Cta } from '../components/Cta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar, the hero, the
 * demo-variant showcase, the purchase CTA, and the copyright footer.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900 transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Demos />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
