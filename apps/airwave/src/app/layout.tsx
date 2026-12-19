import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Airwave — Podcast',
  description:
    'Airwave — a free podcast landing template with featured and recent episodes, host bio, sponsors, listener testimonials, newsletter, FAQ, and contact form.',
}

/* Dark is the DEFAULT experience (the demo ships dark-first); apply the
   persisted preference before hydration, exactly like the React twin's
   pre-paint bootstrap, so a returning light-mode visitor has no flash. */
const themeBootstrap = `
(() => {
  try {
    if (localStorage.getItem('airwave-dark') !== '0') {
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
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
