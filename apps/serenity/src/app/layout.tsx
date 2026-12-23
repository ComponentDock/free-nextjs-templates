import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Serenity — Spa & Beauty',
  description:
    'Serenity — a free spa & beauty center template with a full-height hero, benefits intro, services, treatments, massage therapies, pricing tables, testimonials, stats, recent posts, a photo gallery, and a footer, built with React, Tailwind CSS, and TypeScript.',
}

/* The twin's Navbar persists the dark-mode choice in localStorage and
   flips `.dark` on <html> from a client effect; the client initializer is
   guarded with `typeof window` because static-export prerender runs it on
   the server. No pre-hydration script is added (the twin has none). */

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Prata&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
