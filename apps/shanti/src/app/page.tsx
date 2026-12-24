import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Services } from '../components/Services'
import { Programs } from '../components/Programs'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'
import { Counter } from '../components/Counter'
import { Blog } from '../components/Blog'
import { Gallery } from '../components/Gallery'
import { Footer } from '../components/Footer'

/**
 * Shanti — yoga & wellness landing page. Section order matches the React
 * twin 1:1: navbar → hero → intro → services → programs → pricing →
 * testimonial → counter → blog → gallery → footer. The twin's `App` held
 * no shared state (its only effect set `document.title`), so this page is
 * a plain server component; the title lives in the `metadata` export of
 * `layout.tsx`.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-black">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Programs />
        <Pricing />
        <Testimonials />
        <Counter />
        <Blog />
        <Gallery />
      </main>
      <Footer />
    </div>
  )
}
