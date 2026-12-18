import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vows — Wedding Planner Template',
  description:
    'Vows — a wedding planner template. Services, portfolio, venue transformations, packages, testimonials, FAQ and a consultation call to action.',
}

/* Light theme is the DEFAULT (matches the original design); honor a
   previously persisted "dark" choice from the theme toggle. This runs
   before hydration, exactly like the React twin's pre-render bootstrap,
   so a returning dark-mode visitor has no flash. */
const themeBootstrap = `
(() => {
  try {
    if (localStorage.getItem('vows-theme') === 'dark') {
      document.documentElement.classList.add('dark')
    }
  } catch {}
})()
`

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
