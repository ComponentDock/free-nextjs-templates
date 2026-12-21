import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dapper — Barber Shop Template',
  description:
    'Dapper — a free barber shop template with a photo hero, about split, services, style catalogue, barbers team, testimonials, pricing, blog, and a newsletter footer, built with Next.js, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Roboto:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
