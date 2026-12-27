import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Newswire — News Template',
  description:
    "Newswire — a clean editorial news & magazine template with a hero carousel, editor's pick, trending and popular numbered lists, category columns, a newsletter subscribe section and a minimal footer. Built with Next.js, Tailwind CSS, and TypeScript.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=B612+Mono:wght@400;700&family=Cabin:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
