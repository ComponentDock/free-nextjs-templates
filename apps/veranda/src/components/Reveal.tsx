'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@free-nextjs-templates/ui'
import { prefersReducedMotion } from '../lib/motion'

export interface RevealProps {
  children: ReactNode
  className?: string
  /** Delay in ms, applied as the transition delay (the reference's `data-delay`). */
  delay?: number
}

/**
 * Opt-in band reveal: the block fades in and rises 20 px once, the first time
 * it intersects. Both escape hatches are honoured — no `IntersectionObserver`
 * (jsdom, old browsers) or a reduced-motion preference renders the content
 * visible immediately, so nothing can be left at `opacity: 0`. During the
 * static-export prerender there is no observer either, so the shipped HTML
 * carries visible content.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const [shown, setShown] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const animated = typeof IntersectionObserver !== 'undefined' && !prefersReducedMotion()

  useEffect(() => {
    if (!animated) {
      return
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setShown(true)
      }
    })

    observer.observe(ref.current as Element)
    return () => observer.disconnect()
  }, [animated])

  const pending = animated && !shown

  return (
    <div
      ref={ref}
      data-reveal={pending ? 'pending' : 'shown'}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        'transition-all duration-700 ease-out',
        pending ? 'translate-y-5 opacity-0' : 'translate-y-0 opacity-100',
        className,
      )}
    >
      {children}
    </div>
  )
}
