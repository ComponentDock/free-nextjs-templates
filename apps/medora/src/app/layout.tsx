import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Medora — Medical Clinic Template',
  description:
    'Medora — a single-page medical clinic website template. Quality care, departments, doctors and online appointment requests.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
