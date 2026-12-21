import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { Brands } from '../components/Brands'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the transparent header
 * (navbar), the sections inside `main`, then the footer. The document
 * title lives in the `metadata` export of `src/app/layout.tsx` (static
 * export has no runtime `document.title` effect). The React twin has no
 * skip link and no `main` id — neither is added.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-gray-950 font-sans text-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <Testimonials />
        <Brands />
      </main>
      <Footer />
    </div>
  )
}
