import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { documentTitle, siteDescription } from '../data'
import './globals.css'

export const metadata: Metadata = {
  title: documentTitle,
  description: `${siteDescription} Built with Next.js, Tailwind CSS, and TypeScript.`,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;1,400&family=Montserrat:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
