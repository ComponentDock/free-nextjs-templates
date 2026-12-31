import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { ClientLogos } from '../components/ClientLogos'
import { About } from '../components/About'
import { LiveStreams } from '../components/LiveStreams'
import { LatestWar } from '../components/LatestWar'
import { Gallery } from '../components/Gallery'
import { UpcomingFighter } from '../components/UpcomingFighter'
import { Pricing } from '../components/Pricing'
import { Footer } from '../components/Footer'

/* Arena — gaming/esports landing, recreation of the reference design.
   Section order (1:1): navbar → hero → client logos → about → live
   streams → latest war → gallery → upcoming fighter → pricing →
   footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (navbar menus + dark mode, the newsletter form,
   the countdown interval) stays inside the three client components
   (`Navbar`, `Footer`, `UpcomingFighter`), exactly like the twin's
   component tree. Every other section has no client-only APIs and stays
   a server component. */
export default function Page() {
  return (
    <div className="min-h-screen bg-navy-950 font-sans text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-magenta-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ClientLogos />
        <About />
        <LiveStreams />
        <LatestWar />
        <Gallery />
        <UpcomingFighter />
        <Pricing />
      </main>
      <Footer />
    </div>
  )
}
