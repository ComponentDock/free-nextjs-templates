import { Mail, MapPin, Phone } from 'lucide-react'
import { SocialLinks } from './SocialLinks'

// The labels keep the reference's wording; each href points at a section id
// that exists on this page (the page has no blog section, so "Blog" scrolls
// back to the top like the reference's blog post links do).
const links = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Blog', href: '#home' },
  { label: 'Contact', href: '#contact' },
] as const

const posts = [
  'Why we love stock photos',
  'Designin on grid. A few rules.',
  '2017 World Design Congress',
] as const

export function Footer() {
  return (
    <footer className="bg-ink py-16 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-display text-xl font-bold text-white">About Motif</h3>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              A free creative business template built with React, Tailwind CSS, and TypeScript.
            </p>
            <div className="mt-6">
              <SocialLinks inverted />
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-white">Fast links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-white">Blog</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {posts.map((post) => (
                <li key={post}>
                  <a href="#home" className="text-gray-400 transition-colors hover:text-white">
                    {post}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xl font-bold text-white">Contact Info</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" aria-hidden="true" />
                <span className="text-gray-400">43 Raymouth Rd. Baltemoer, London 3910</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" aria-hidden="true" />
                <span className="text-gray-400">+1 (123) 456-7890</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary-400" aria-hidden="true" />
                <span className="text-gray-400">info@motif.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-white/10 pt-8 text-sm text-gray-400 sm:flex-row sm:justify-between">
          <p>Copyright © {new Date().getFullYear()} Motif. All rights reserved.</p>
          <p>
            Made with <span aria-hidden="true">♥</span> by Motif
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-6 text-center text-xs opacity-70">
        More templates at{' '}
        <a href="https://www.componentdock.com/" className="underline underline-offset-4">
          Component Dock
        </a>
      </div>
    </footer>
  )
}
