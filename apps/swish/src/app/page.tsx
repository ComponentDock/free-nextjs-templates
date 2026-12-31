import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Events } from '../components/Events'
import { Learn } from '../components/Learn'
import { Program } from '../components/Program'
import { Players } from '../components/Players'
import { Gallery } from '../components/Gallery'
import { Blog } from '../components/Blog'
import { Social } from '../components/Social'
import { Footer } from '../components/Footer'

/* Swish — basketball school landing, recreation of the reference design.
   Section order (1:1): header (top bar + navbar) → hero → about →
   events → learn → program → players → gallery → blog → social →
   footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (header menus, the learn play toggle, the
   newsletter form) stays inside the three client components (`Header`,
   `Learn`, `Footer`), exactly like the twin's component tree. Every other
   section has no client-only APIs and stays a server component. */
export default function Page() {
  return (
    <div className="bg-white font-sans text-body">
      <Header />
      <main>
        <Hero />
        <About />
        <Events />
        <Learn />
        <Program />
        <Players />
        <Gallery />
        <Blog />
        <Social />
      </main>
      <Footer />
    </div>
  )
}
