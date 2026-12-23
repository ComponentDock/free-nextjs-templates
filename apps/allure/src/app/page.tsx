import { Navbar } from '../components/Navbar'
import { SocialRail } from '../components/SocialRail'
import { Hero } from '../components/Hero'
import { Intro } from '../components/Intro'
import { Models } from '../components/Models'
import { WeekModel } from '../components/WeekModel'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the fixed dark navbar (client —
 * the mobile-menu state lives there), the social rail + five sections
 * inside `main`, then the white footer. The document title lives in the
 * `metadata` export of `src/app/layout.tsx` (static export has no runtime
 * `document.title` effect).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white transition-colors dark:bg-gray-950">
      <Navbar />
      <main className="flex-1">
        <SocialRail />
        <Hero />
        <Intro />
        <Models />
        <WeekModel />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
