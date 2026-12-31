import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Volunteer } from '../components/Volunteer'
import { Services } from '../components/Services'
import { Grants } from '../components/Grants'
import { VolunteerBand } from '../components/VolunteerBand'
import { Causes } from '../components/Causes'
import { IntroRow } from '../components/IntroRow'
import { Counter } from '../components/Counter'
import { Blog } from '../components/Blog'
import { Sponsorship } from '../components/Sponsorship'
import { SuccessStories } from '../components/SuccessStories'
import { Footer } from '../components/Footer'

/* Kindred — charity / NGO landing, recreation of the reference design.
   Section order (1:1): navbar → hero → volunteer split → services →
   grants → volunteer band → causes → intro row → counter → blog →
   sponsorship → success stories → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (navbar dark-mode toggle + mobile menu, the
   success-stories testimonial carousel) stays inside the two client
   components (`Navbar`, `SuccessStories`), exactly like the twin's
   component tree. Every other section has no client-only APIs and stays a
   server component. */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main>
        <Hero />
        <Volunteer />
        <Services />
        <Grants />
        <VolunteerBand />
        <Causes />
        <IntroRow />
        <Counter />
        <Blog />
        <Sponsorship />
        <SuccessStories />
      </main>
      <Footer />
    </div>
  )
}
