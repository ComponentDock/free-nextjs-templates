import { Hero } from '../components/Hero'
import { CoursesGrid } from '../components/CoursesGrid'
import { CtaBand } from '../components/CtaBand'
import { FeatureBand } from '../components/FeatureBand'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Partners } from '../components/Partners'
import { PopularCourses } from '../components/PopularCourses'
import { Testimonials } from '../components/Testimonials'
import { skipLabel } from '../data'

/* Campus — single-page online-university landing. Section order matches the
   reference 1:1: split header → hero slider → green feature band → courses
   grid → testimonials → popular courses → partners → CTA band → dark
   footer, plus the repo-standard Component Dock credit.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   effect — the React twin's App.tsx title effect is dropped); all
   interactive state (sticky menu, mobile menu, slider autoplay) stays
   inside the two client components (`Header`, `Hero`), exactly like the
   React twin's component tree. Every other section has no client-only APIs
   and stays a server component. */

export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-heading">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        {skipLabel}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <FeatureBand />
        <CoursesGrid />
        <Testimonials />
        <PopularCourses />
        <Partners />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
