import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vantage — Business & Finance',
  description:
    'Vantage — a free business & finance landing template with a white navbar, gradient hero, offer cards, top-rated features, a filterable project gallery, a free quotation form, latest blog posts, and a dark footer, built with Next.js, Tailwind CSS, and TypeScript.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css?family=Roboto:400,500,700|Poppins:600"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
