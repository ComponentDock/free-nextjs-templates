import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { ServiceTimes } from '../components/ServiceTimes'
import { WhatToExpect } from '../components/WhatToExpect'
import { WatchListen } from '../components/WatchListen'
import { GetInvolved } from '../components/GetInvolved'
import { Stories } from '../components/Stories'
import { CtaStats } from '../components/CtaStats'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the fixed header banner, then the
 * eight sections inside main, then the footer.
 */
export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-charcoal-900 dark:bg-charcoal-900 dark:text-white">
      <Navbar />
      <main>
        <Hero />
        <ServiceTimes />
        <WhatToExpect />
        <WatchListen />
        <GetInvolved />
        <Stories />
        <CtaStats />
      </main>
      <Footer />
    </div>
  )
}
