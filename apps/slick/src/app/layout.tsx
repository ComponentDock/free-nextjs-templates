import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Slick — Barber Shop Template',
  description:
    'Slick — a free barber shop template with a photo hero, about section, top prices band, For Hair / For Beard categories, services, Instagram strip, testimonials, and a dark footer, built with React, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=Chivo:wght@400;700;900&family=Open+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
