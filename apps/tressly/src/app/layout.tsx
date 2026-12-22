import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tressly — Hair Salon Template',
  description:
    'Tressly — a hair salon template with green accents. Hero slider, opening hours, featured services and a newsletter footer.',
}

/* The twin persists its dark preference to localStorage from the navbar
   (see components/Navbar.tsx); light is the default experience and there
   is no pre-hydration script to add for the static export. */

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
