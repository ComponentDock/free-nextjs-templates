import { TopBar } from '../components/TopBar'
import { Navbar } from '../components/Navbar'
import { HeroSlider } from '../components/HeroSlider'
import { About } from '../components/About'
import { Counter } from '../components/Counter'
import { Services } from '../components/Services'
import { MenuSection } from '../components/MenuSection'
import { Reservation } from '../components/Reservation'
import { Chefs } from '../components/Chefs'
import { Testimony } from '../components/Testimony'
import { Footer } from '../components/Footer'

/* Palate — single-page restaurant landing. Section order matches the React
   twin's `App.tsx` 1:1: black top info bar → transparent navbar over the
   750px hero slider → About (script subheading + orange play circle) →
   counter band → catering services → menu grid → reservation split →
   master chefs → testimony carousel → dark footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (navbar scroll/mobile state, hero auto-advance,
   count-up stats, reservation form, testimonial carousel, newsletter
   form) stays inside the six client components (`Navbar`, `HeroSlider`,
   `Counter`, `Reservation`, `Testimony`, `Footer`), exactly like the
   twin's component tree. Every other section has no client-only APIs and
   stays a server component. */

export default function Page() {
  return (
    <div className="font-sans">
      <TopBar />
      <Navbar />
      <main>
        <HeroSlider />
        <About />
        <Counter />
        <Services />
        <MenuSection />
        <Reservation />
        <Chefs />
        <Testimony />
      </main>
      <Footer />
    </div>
  )
}
