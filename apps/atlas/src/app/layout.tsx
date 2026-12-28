import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { documentTitle } from '../data'
import './globals.css'

export const metadata: Metadata = {
  title: documentTitle,
  description:
    'Atlas — a blog & magazine template with a fixed transparent header, a full-width hero photo slider with a numbered posts strip, twin nine-tab category sections, a four-widget sidebar, and a dark #161616 footer, built with Next.js, Tailwind CSS, and TypeScript.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@300;400;500;700&family=Work+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
