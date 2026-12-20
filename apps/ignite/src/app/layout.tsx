import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ignite — Youth Ministry Template',
  description:
    'Ignite — a free youth ministry landing template with a dark hero, upcoming events, small groups, media content, leaders, testimonials, and CTA band.',
}

/* Light is the DEFAULT experience; apply the persisted dark preference
   before hydration, exactly like the React twin's index.html script, so a
   returning dark-mode visitor has no flash (the twin persists under the
   `theme` key with the values "dark"/"light"). */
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
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
