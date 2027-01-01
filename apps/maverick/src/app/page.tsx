import { About } from '../components/About'
import { Blog } from '../components/Blog'
import { Contact } from '../components/Contact'
import { CounterBand } from '../components/CounterBand'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { HireMe } from '../components/HireMe'
import { Projects } from '../components/Projects'
import { Resume } from '../components/Resume'
import { Services } from '../components/Services'
import { Skills } from '../components/Skills'

/* Maverick — single-page freelance web designer portfolio: fixed header →
   hero (two stacked slides) → About → Resume → Services → Skills →
   Projects → Blog → counter band → hire-me band → Contact → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the
   three client components (`Header` — scroll listener + mobile menu,
   `CounterBand` — IntersectionObserver + count-up, `Contact` — form
   state), exactly like the twin's component tree. Every other file has
   no client-only APIs and renders at build time. */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-body">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Resume />
        <Services />
        <Skills />
        <Projects />
        <Blog />
        <CounterBand />
        <HireMe />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
