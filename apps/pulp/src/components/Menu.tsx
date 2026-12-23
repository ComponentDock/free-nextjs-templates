'use client'

import { useState } from 'react'
import { Header } from './Header'
import { NavOverlay } from './NavOverlay'

/**
 * Client wrapper holding the fullscreen-menu open state: the header's
 * hamburger opens it, the overlay's close control and link clicks close it.
 * The rest of the page stays server-rendered.
 */
export function Menu() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <NavOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
