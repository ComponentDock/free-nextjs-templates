'use client'

import { useState } from 'react'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { Services } from '../components/Services'
import { Testimonials } from '../components/Testimonials'
import { Footer } from '../components/Footer'
import { AppointmentPanel } from '../components/AppointmentPanel'

/**
 * Lustre — hair-salon landing page. Section order matches the React twin
 * 1:1: navbar → photo hero → services band → testimonials band → contact
 * footer, with the appointment panel mounted after the footer. The
 * `appointmentOpen` state lives here because the Navbar (at the top) and
 * the AppointmentPanel (at the end) share it — hence `'use client'`. The
 * document title lives in the `metadata` export of `layout.tsx` (static
 * export has no runtime `document.title` effect).
 */
export default function Page() {
  const [appointmentOpen, setAppointmentOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar onBookAppointment={() => setAppointmentOpen(true)} />
      <main className="flex-1">
        <Hero />
        <Services />
        <Testimonials />
      </main>
      <Footer />
      <AppointmentPanel open={appointmentOpen} onClose={() => setAppointmentOpen(false)} />
    </div>
  )
}
