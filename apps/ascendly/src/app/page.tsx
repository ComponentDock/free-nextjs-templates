import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Features } from '../components/Features'
import { Solutions } from '../components/Solutions'
import { Testimonial } from '../components/Testimonial'
import { Blog } from '../components/Blog'
import { CtaBand } from '../components/CtaBand'
import { Footer } from '../components/Footer'

/* Ascendly — business-consulting landing, measured from the reference design.
   Section order (1:1): navbar → hero (split white/cream + typed headline) →
   feature cards → "Our Solutions" → testimonial → blog → CTA band → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title` —
   the twin's index.html `<title>`/description are expressed as metadata);
   all interactive state (navbar dark-mode toggle, hero typed-word
   interval) stays inside the two client components (`Navbar`, `Hero`),
   exactly like the twin's component tree. Every other section has no
   client-only APIs and stays a server component. */
export default function Page() {
  return (
    <div className="font-sans text-muted">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Solutions />
        <Testimonial />
        <Blog />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}
