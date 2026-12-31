import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Serverly — Web Hosting',
  description:
    'Serverly — a free web hosting landing template with a dark hero, domain search, domain pricing strip, hosting features, wave pricing plans, and a support footer, built with Next.js, Tailwind CSS, and TypeScript.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css?family=Montserrat:300,400,500,600,700,800,900"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
