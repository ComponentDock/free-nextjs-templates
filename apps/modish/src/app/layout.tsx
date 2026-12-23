import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Modish — Fashion Store',
  description:
    'Modish — a free fashion eCommerce template with a product spotlight hero, secure payments features, a latest products grid, a filterable top selling grid, a promo banner, and a footer, built with React, Tailwind CSS, and TypeScript.',
}

/* The twin has no dark-mode toggle (its Navbar never flips `.dark`), so
   light is the default experience and there is no pre-hydration script
   to add for the static export. */

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
