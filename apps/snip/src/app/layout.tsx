import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Snip — Barber Shop Template',
  description:
    'Snip — a free barber shop template with a photo hero slider, about section, services, pricing list, expert team, and a navy footer, built with React, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=Rufina:wght@400;700&family=Karla:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
