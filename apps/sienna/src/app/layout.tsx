import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sienna — Barber Shop Template',
  description:
    'Sienna — a free barber shop template with a hero, about section, advance features, video band, services, team, pricing plan, testimonials, blog, and a dark footer with newsletter, built with React, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&family=Roboto+Condensed:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
