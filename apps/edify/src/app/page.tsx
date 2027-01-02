import { CtaBanner } from '../components/CtaBanner'
import { FeaturedCourses } from '../components/FeaturedCourses'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { LearnNewSkills } from '../components/LearnNewSkills'
import { LearnerOutcomes } from '../components/LearnerOutcomes'
import { Services } from '../components/Services'
import { Team } from '../components/Team'
import { Topics } from '../components/Topics'

/* Edify — an online learning platform landing page. Section order mirrors the
   source template 1:1: header → hero → services → featured courses → learn new
   skills → explore top subjects → learner outcomes → community experts →
   CTA → footer.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` — the twin's index.html
   <title> is expressed as metadata); all interactive state stays inside the
   one client component (`Header` — scroll listener + mobile menu), exactly
   like the twin's component tree. Every other file has no client-only APIs
   and renders at build time. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-body transition-colors dark:bg-gray-950">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <FeaturedCourses />
        <LearnNewSkills />
        <Topics />
        <LearnerOutcomes />
        <Team />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
