import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Locks — Hair Salon Template',
  description:
    'Locks — a free hair salon template with a photo hero, contact info bar, services, pricing, stylist team, shop, gallery, stats, blog, and a dark footer with widgets, built with React, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=Cookie&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
