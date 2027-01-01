import { BrandStrip } from '../components/BrandStrip'
import { CausesSection } from '../components/CausesSection'
import { CollectionSection } from '../components/CollectionSection'
import { ConditionSection } from '../components/ConditionSection'
import { DonationBanner } from '../components/DonationBanner'
import { DonationFormSection } from '../components/DonationFormSection'
import { EventsSection } from '../components/EventsSection'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'

/* Altruist — single-page charity & donation template: fixed header → hero
   (copy + photo/donation box) → Major Causes → Experience stats →
   condition → donation banner → overlapping donation form → brand logos →
   Upcoming Events → footer.

   The document title lives in the `metadata` export of
   `src/app/layout.tsx` (static export has no runtime `document.title`
   — the twin's index.html `<title>`/description are expressed as
   metadata); all interactive state and event handlers stay inside the
   four client components (`Header` — scroll listener + dropdowns +
   mobile menu, `Hero` — video modal state, `DonationForm` — form state,
   `Footer` — newsletter state), exactly like the twin's component tree.
   Every other file has no client-only APIs and renders at build time. */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-body">
      <Header />
      <main className="flex-1">
        <Hero />
        <CausesSection />
        <CollectionSection />
        <ConditionSection />
        <DonationBanner />
        <DonationFormSection />
        <BrandStrip />
        <EventsSection />
        <Footer />
      </main>
    </div>
  )
}
