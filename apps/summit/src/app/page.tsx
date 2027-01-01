import { AboutCountdown } from '../components/AboutCountdown'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { HeroSlider } from '../components/HeroSlider'
import { LatestNews } from '../components/LatestNews'
import { Schedule } from '../components/Schedule'
import { Speakers } from '../components/Speakers'
import { Sponsors } from '../components/Sponsors'
import { TicketPricing } from '../components/TicketPricing'

/* Summit — a conference & event landing page. Section order mirrors the
   source template 1:1: header → hero slider → about + countdown → speakers
   → schedule → ticket pricing → sponsors + testimonials → latest news →
   contact → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html <title> is expressed as metadata); all
   interactive state stays inside the six client components (`Header` —
   scroll/dropdown/mobile state, `HeroSlider` — slide index,
   `AboutCountdown` — ticking timer, `Schedule` — day tab state,
   `Sponsors` — carousel state, `Contact` — form state), exactly like
   the twin's component tree. Every other file has no client-only APIs
   and renders at build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-navy font-sans text-white">
      <Header />
      <main className="flex-1">
        <HeroSlider />
        <AboutCountdown />
        <Speakers />
        <Schedule />
        <TicketPricing />
        <Sponsors />
        <LatestNews />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
