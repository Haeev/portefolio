'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useReducedMotion } from '@/lib/useReducedMotion'

type HeroContentProps = {
  children: React.ReactNode
}

export const HeroContent = ({ children }: HeroContentProps) => {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !ref.current) return

    const targets = ref.current.querySelectorAll('[data-hero-reveal]')
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: '100%',
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out',
        delay: 0.2,
      })
    }, ref)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div ref={ref} className="overflow-hidden">
      {children}
    </div>
  )
}
