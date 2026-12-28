import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { documentTitle } from '../data'
import './globals.css'

export const metadata: Metadata = {
  title: documentTitle,
  description:
    'Newsstand — a modern magazine & blog landing template with a fixed header, category-colored post cards, a grey featured band, sidebar widgets and a light footer, built with Next.js, Tailwind CSS, and TypeScript.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700&family=Nunito+Sans:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
