import { About } from '../components/About'
import { BlogSection } from '../components/BlogSection'
import { Counter } from '../components/Counter'
import { Footer } from '../components/Footer'
import { HeroSlider } from '../components/HeroSlider'
import { Navbar } from '../components/Navbar'
import { RecentStories } from '../components/RecentStories'
import { Subscribe } from '../components/Subscribe'
import { skipLabel } from '../data'

/** Fable — food & lifestyle blog template. Section order mirrors the React
 *  twin 1:1: skip link → sticky navbar → main (hero slider → recent stories
 *  → blog list + sidebar → about → counter → subscribe) → dark footer. */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        {skipLabel}
      </a>
      <Navbar />
      <main id="main">
        <HeroSlider />
        <RecentStories />
        <BlogSection />
        <About />
        <Counter />
        <Subscribe />
      </main>
      <Footer />
    </div>
  )
}
