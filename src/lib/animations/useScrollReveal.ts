'use client'

import { useEffect, RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/lib/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type ScrollRevealOptions = {
  y?: number
  delay?: number
  stagger?: number
  selector?: string
}

export const useScrollReveal = (
  ref: RefObject<HTMLElement | null>,
  options: ScrollRevealOptions = {}
) => {
  const reducedMotion = useReducedMotion()
  const { y = 40, delay = 0, stagger = 0.12, selector = '[data-reveal]' } = options

  useEffect(() => {
    if (reducedMotion || !ref.current) return

    const targets = ref.current.querySelectorAll(selector)
    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 0.9,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [ref, reducedMotion, y, delay, stagger, selector])
}
