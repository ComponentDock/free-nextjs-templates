import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { BookingForm } from '../components/BookingForm'
import { Welcome } from '../components/Welcome'
import { Rooms } from '../components/Rooms'
import { Photos } from '../components/Photos'
import { RestaurantMenu } from '../components/RestaurantMenu'
import { Testimonials } from '../components/Testimonials'
import { Events } from '../components/Events'
import { CtaBanner } from '../components/CtaBanner'
import { Footer } from '../components/Footer'

/* Lodgely — luxury hotel landing page. Section order matches the React
   twin's App.tsx 1:1: sticky navbar, hero, booking form, welcome, rooms,
   photos, restaurant menu, testimonials, events, CTA banner, footer.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); interactive state
   (mobile menu, tabs, newsletter) stays inside the client components, exactly
   like the twin's component tree. */

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-body transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BookingForm />
        <Welcome />
        <Rooms />
        <Photos />
        <RestaurantMenu />
        <Testimonials />
        <Events />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}
