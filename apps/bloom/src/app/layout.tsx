import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bloom — Beauty Salon Template',
  description:
    'Bloom — a free beauty salon template with a hero, about section, beauty experts team, discount band, portfolio, beauty pricing, counters, blog, appointment form, and footer, built with React, Tailwind CSS, and TypeScript.',
}

/* The twin's dark toggle is in-memory only (see components/Navbar.tsx):
   light is the default experience and there is no pre-hydration script
   to add for the static export. */

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Work+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
