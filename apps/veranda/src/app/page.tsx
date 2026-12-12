import { TopChrome, BottomBars } from '../components/Chrome'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { CounterBand } from '../components/CounterBand'
import { Channels } from '../components/Channels'
import { Discussions } from '../components/Discussions'
import { Members } from '../components/Members'
import { Events } from '../components/Events'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'
import { Faq } from '../components/Faq'
import { ClosingCta } from '../components/ClosingCta'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: chrome, the header, the hero, the
 * counter band, the six channels, the thread list, the member spotlight, the
 * calendar, the tiers, the carousel, the questions, and the closing band over a
 * four-block footer.
 */
export default function Page() {
  return (
    <div id="top" className="min-h-screen bg-white">
      <TopChrome />
      <Header />

      <main id="main-content">
        <Hero />
        <CounterBand />
        <Channels />
        <Discussions />
        <Members />
        <Events />
        <Pricing />
        <Testimonials />
        <Faq />
        <ClosingCta />
      </main>

      <Footer />
      <BottomBars />
    </div>
  )
}
