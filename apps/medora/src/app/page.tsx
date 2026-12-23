import { UtilityBar } from '../components/UtilityBar'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { FeatureBar } from '../components/FeatureBar'
import { Welcome } from '../components/Welcome'
import { Departments } from '../components/Departments'
import { Doctors } from '../components/Doctors'
import { Facilities } from '../components/Facilities'
import { Appointment } from '../components/Appointment'
import { Footer } from '../components/Footer'

/**
 * One page in the reference's band order: the utility strip, the sticky
 * navbar (client — the mobile-menu state lives there), the seven sections
 * inside `main`, then the dark navy footer. The document title lives in the
 * `metadata` export of `src/app/layout.tsx` (static export has no runtime
 * `document.title` effect).
 */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <UtilityBar />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeatureBar />
        <Welcome />
        <Departments />
        <Doctors />
        <Facilities />
        <Appointment />
      </main>
      <Footer />
    </div>
  )
}
