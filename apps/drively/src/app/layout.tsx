import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Drively — Car Rental Template',
  description:
    'Drively — a free car rental template with a featured car hero, trip booking form, offer carousel, services, how-it-works steps, testimonials, blog, and footer, built with Next.js, Tailwind CSS, and TypeScript.',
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700;9..40,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
