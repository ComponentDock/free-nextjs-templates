import { Header } from '../components/Header'
import { HeroSlider } from '../components/HeroSlider'
import { Footer } from '../components/Footer'

/* Framely — photography studio one-pager, recreation of the reference
   design. Section order (1:1): header → hero slider → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state (header mobile menu + search
   overlay, the coverflow hero with autoplay and lightbox) stays inside
   the three client components (`Header`, `SearchOverlay`,
   `HeroSlider`), exactly like the twin's component tree. Every other
   file has no client-only APIs and stays a server component. */
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSlider />
      </main>
      <Footer />
    </>
  )
}
