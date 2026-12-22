import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mane — Hair Salon Template',
  description:
    'Mane — a free hair salon template with a photo hero, service cards, appointment booking form, team, gallery, pricing, testimonials, and a plum footer.',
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
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
