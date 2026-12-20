import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cura — Healthcare Center',
  description:
    'Cura — a free healthcare center landing template with top info bar, appointment booking, doctor profiles, medical services, emergency hotline, patient testimonials, insurance information, about, and contact sections.',
}

/* Light is the DEFAULT experience (the demo ships light-first); apply the
   persisted dark preference before hydration, exactly like the React twin's
   pre-paint bootstrap, so a returning dark-mode visitor has no flash. */
const themeBootstrap = `
(() => {
  try {
    if (localStorage.getItem('cura-dark') === '1') {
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
