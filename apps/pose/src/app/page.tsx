import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { FeaturedModels } from '../components/FeaturedModels'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { TopModels } from '../components/TopModels'
import { Blog } from '../components/Blog'
import { Testimony } from '../components/Testimony'
import { Appointment } from '../components/Appointment'
import { Quote } from '../components/Quote'
import { Footer } from '../components/Footer'

/**
 * Pose — model-agency one-pager. Section order matches the React twin 1:1:
 * sticky ink navbar → photo hero → featured model cards → about split →
 * dark services band → top-models grid → blog band → testimony quote →
 * night contact band → quote CTA → four-column footer. The document title
 * lives in the `metadata` export of `layout.tsx` (static export has no
 * runtime `document.title` effect).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white transition-colors dark:bg-gray-950">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedModels />
        <About />
        <Services />
        <TopModels />
        <Blog />
        <Testimony />
        <Appointment />
        <Quote />
      </main>
      <Footer />
    </div>
  )
}
