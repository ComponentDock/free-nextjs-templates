import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { documentTitle } from '../data'
import './globals.css'

export const metadata: Metadata = {
  title: documentTitle,
  description:
    'Zesty — a minimal food & recipe blog home page template with a recipe-card hero, top recipes of the week, a filterable recipe grid, featured recipes, a newsletter footer, and a fullscreen search overlay, built with Next.js, Tailwind CSS, and TypeScript.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
