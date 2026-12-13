'use client'

import { useState } from 'react'
import { AuthModal } from '../components/AuthModal'
import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Features } from '../components/Features'
import { Footer } from '../components/Footer'
import { Hero } from '../components/Hero'
import { Navbar } from '../components/Navbar'
import { Pricing } from '../components/Pricing'
import { Testimonials } from '../components/Testimonials'

/**
 * One page in the reference's band order: the navbar, the hero, pricing,
 * features, testimonials, about, contact, the footer, and the auth modal
 * opened from the navbar's "Sign in" button.
 */
export default function Page() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink transition-colors dark:bg-gray-950 dark:text-gray-100">
      <Navbar onSignIn={() => setModalOpen(true)} />
      <main className="flex-1">
        <Hero />
        <Pricing />
        <Features />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      <AuthModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  )
}
