import { BlogGrid } from '../components/BlogGrid'
import { Footer } from '../components/Footer'
import { HeroSlider } from '../components/HeroSlider'
import { InstagramStrip } from '../components/InstagramStrip'
import { Navbar } from '../components/Navbar'
import { skipLabel } from '../data'

/** Miscellany — magazine blog template. Section order mirrors the React
 *  twin 1:1: skip link → sticky navbar → main (hero slider → blog grid →
 *  Instagram strip) → dark footer. */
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
        <BlogGrid />
        <InstagramStrip />
      </main>
      <Footer />
    </div>
  )
}
