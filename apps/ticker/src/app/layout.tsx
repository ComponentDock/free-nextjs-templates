import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ticker — Trading Education Template',
  description:
    'Ticker — a trading education template. Live market ticker, markets, courses, mentors, pricing and FAQ.',
}

/* Dark mode is the DEFAULT (matches the original design); honor a
   previously persisted "light" choice from the theme toggle. This runs
   before hydration, exactly like the React twin's pre-render bootstrap,
   so the default-dark first paint has no flash. */
const themeBootstrap = `
(() => {
  try {
    var saved = localStorage.getItem('ticker-theme')
    document.documentElement.classList.toggle('dark', saved !== 'light')
  } catch {
    document.documentElement.classList.add('dark')
  }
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Sora:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
