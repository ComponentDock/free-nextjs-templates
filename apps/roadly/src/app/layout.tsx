import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Roadly — Car Rental Template',
  description:
    'Roadly — a free car rental landing template with a booking hero, car filter strip, services, car fleet, workflow steps, testimonials, about CTA, and blog, built with Next.js, Tailwind CSS, and TypeScript.',
}

/* The React twin keeps the dark preference in component state only (no
   persistence, no pre-hydration script) — light is the default experience
   and the navbar toggle flips `.dark` on <html>. Nothing to bootstrap. */

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
