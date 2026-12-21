import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Clutch — Car Dealership Template',
  description:
    'Clutch — a free car dealership landing template with a photo hero, rental/buy search form, services, vehicle offers, blog, and contact footer, built with Next.js, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
