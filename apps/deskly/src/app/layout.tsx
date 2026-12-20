import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Deskly — Coworking Template',
  description:
    'Deskly — a free coworking space landing template with a hero stats row, workspace and amenity grids, community events, monthly/annual pricing, testimonials, and an FAQ accordion.',
}

/* Light is the DEFAULT experience; apply the persisted dark preference
   before hydration, exactly like the React twin's effect, so a returning
   dark-mode visitor has no flash (the twin persists under the `theme`
   key with the values "dark"/"light"). */
const themeBootstrap = `
(() => {
  try {
    if (localStorage.getItem('theme') === 'dark') {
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
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
