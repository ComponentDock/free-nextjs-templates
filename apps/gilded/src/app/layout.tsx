import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Gilded — Hair Salon Template',
  description:
    'Gilded — a free hair salon template with a photo welcome hero, about split, services, why-choose-us band, portfolio, experts, latest news, a CTA band, and a footer with opening times, built with React, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Open+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
