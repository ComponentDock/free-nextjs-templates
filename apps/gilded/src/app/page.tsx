import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { WhyChooseUs } from '../components/WhyChooseUs'
import { Work } from '../components/Work'
import { Experts } from '../components/Experts'
import { Blog } from '../components/Blog'
import { CtaBand } from '../components/CtaBand'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the header
 * (navbar), the sections inside `main`, then the footer. The document
 * title lives in the `metadata` export of `src/app/layout.tsx` (static
 * export has no runtime `document.title` effect). The React twin has no
 * skip link and no `main` id — neither is added.
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Work />
        <Experts />
        <Blog />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
