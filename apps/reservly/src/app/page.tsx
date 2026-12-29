import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'

/* Reservly — single-page travel reservation form. Section order matches the
   reference 1:1: dark navbar → full-viewport hero (booking form card +
   "Make Your Reservation" headline) → dark footer.

   The document title lives in the `metadata` export of `src/app/layout.tsx`
   (static export has no runtime `document.title` effect); all interactive
   state (mobile menu, form validation, steppers) stays inside the client
   components, exactly like the React twin's component tree. */
export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
      </main>
      <Footer />
    </div>
  )
}
