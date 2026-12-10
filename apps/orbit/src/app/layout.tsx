import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Orbit — Error Page Template',
  description:
    'Orbit — a space-themed 404 error page template with a rocket illustration, large 404 display, page-not-found message, back-to-home button, dark-mode toggle, and minimal footer, built with Next.js, Tailwind CSS, and TypeScript.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
