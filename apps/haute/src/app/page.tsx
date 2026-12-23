import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Portfolio } from '../components/Portfolio'
import { Blog } from '../components/Blog'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the charcoal navbar (client — the
 * dark toggle + mobile-menu state live there), the sections inside `main`,
 * then the white footer. The document title lives in the `metadata` export
 * of `src/app/layout.tsx` (static export has no runtime `document.title`
 * effect).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white transition-colors dark:bg-gray-950">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Intro />
        <Portfolio />
        <Blog />
      </main>
      <Footer />
    </div>
  )
}
