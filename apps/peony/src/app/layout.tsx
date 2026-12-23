import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Peony — Beauty Salon Template',
  description:
    'Peony — a free beauty salon template with a photo hero carousel, about split with service features, numbered services, an appointment booking band, stylist team, gallery, pricing, a happy-customer testimony band, and a footer, built with React, Tailwind CSS, and TypeScript.',
}

/* The twin's dark toggle mutates `document.documentElement.classList`
   from the Navbar's useEffect (see components/Navbar.tsx): light is the
   default experience and there is no pre-hydration script to add for
   the static export. */

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pacifico&family=Playfair+Display:wght@400;500;600;700&family=Work+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
