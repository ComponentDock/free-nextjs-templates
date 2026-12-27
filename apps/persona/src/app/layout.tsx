import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Persona — Personal Branding Website Template',
  description:
    'Persona — a personal branding website template with a fixed transparent header, a blurred full-bleed hero with a stacked headline and pill CTA, a floating action bar, services, a numbered projects showcase, clients, an experience timeline, a validated contact form and a dark footer. Built with Next.js, Tailwind CSS, and TypeScript.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
