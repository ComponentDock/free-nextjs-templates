import { Header } from '../components/Header'
import { HeroSlider } from '../components/HeroSlider'
import { About } from '../components/About'
import { Gallery } from '../components/Gallery'
import { AboutSecond } from '../components/AboutSecond'
import { BookingForm } from '../components/BookingForm'
import { Services } from '../components/Services'
import { Subscribe } from '../components/Subscribe'
import { BlogSection } from '../components/BlogSection'
import { Footer } from '../components/Footer'

/* Bistro — single-page restaurant landing. Section order matches the
   reference 1:1: sticky header → hero slider → about → gallery mosaic →
   about 2 → booking form → services → subscribe band → blog cards →
   footer, plus the repo-standard Component Dock credit.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   effect — the React twin's index.html title is expressed as metadata);
   all interactive state (mobile nav toggle, hero slide index + autoplay,
   reservation form, newsletter form) stays inside the four client
   components (`Header`, `HeroSlider`, `BookingForm`, `Subscribe`), exactly
   like the React twin's component tree. Every other section has no
   client-only APIs and stays a server component. */

export default function Page() {
  return (
    <div className="font-sans">
      <Header />
      <main>
        <HeroSlider />
        <About />
        <Gallery />
        <AboutSecond />
        <BookingForm />
        <Services />
        <Subscribe />
        <BlogSection />
      </main>
      <Footer />
    </div>
  )
}
