import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { DailyOffice } from '../components/DailyOffice'
import { About } from '../components/About'
import { Practices } from '../components/Practices'
import { Retreats } from '../components/Retreats'
import { SacredSpaces } from '../components/SacredSpaces'
import { Directors } from '../components/Directors'
import { Testimonials } from '../components/Testimonials'
import { ClosingCta } from '../components/ClosingCta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the fixed Navbar (banner), then
 * the sections inside `main#main` (preceded by the skip link), then the
 * footer. The document title lives in the `metadata` export of
 * `src/app/layout.tsx` (static export has no runtime `document.title`
 * effect).
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 antialiased dark:bg-stone-950 dark:text-stone-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <DailyOffice />
        <About />
        <Practices />
        <Retreats />
        <SacredSpaces />
        <Directors />
        <Testimonials />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  )
}
