import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Trending } from '../components/Trending'
import { Intro } from '../components/Intro'
import { Products } from '../components/Products'
import { Sale } from '../components/Sale'
import { Testimony } from '../components/Testimony'
import { Blog } from '../components/Blog'
import { Counter } from '../components/Counter'
import { Services } from '../components/Services'
import { Subscribe } from '../components/Subscribe'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the navbar (client — the dark
 * toggle + mobile-menu state live there), the ten sections inside `main`,
 * then the cream footer. The document title lives in the `metadata`
 * export of `src/app/layout.tsx` (static export has no runtime
 * `document.title` effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink transition-colors dark:bg-gray-950">
      <Navbar />
      <main>
        <Hero />
        <Trending />
        <Intro />
        <Products />
        <Sale />
        <Testimony />
        <Blog />
        <Counter />
        <Services />
        <Subscribe />
      </main>
      <Footer />
    </div>
  )
}
