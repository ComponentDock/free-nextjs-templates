import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Seacliff — Luxury Resort Hotel',
  description:
    'Seacliff — a free luxury resort hotel landing template with hero booking widget, rooms & suites, amenities, dining venues, gallery, guest testimonials, FAQ, and newsletter.',
}

/* Light theme is the DEFAULT (matches the original design); honor a
   previously persisted dark choice from the theme toggle. This runs
   before hydration, exactly like the React twin's pre-render bootstrap,
   so a returning dark-mode visitor has no flash. */
const themeBootstrap = `
(() => {
  try {
    if (localStorage.getItem('seacliff-dark') === '1') {
      document.documentElement.classList.add('dark')
    }
  } catch {}
})()
`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
