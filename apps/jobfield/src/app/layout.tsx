import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jobfield — Job Board Template',
  description:
    'Jobfield — a job board template. Search hero, featured jobs, categories, companies, how-it-works tabs, testimonials, FAQ, job alerts and dark mode.',
}

/* Light theme is the DEFAULT (matches the original design); honor a
   previously persisted "dark" choice from the theme toggle. This runs
   before hydration, exactly like the React twin's pre-render bootstrap,
   so a returning dark-mode visitor has no flash. */
const themeBootstrap = `
(() => {
  try {
    if (localStorage.getItem('jobfield-theme') === 'dark') {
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
