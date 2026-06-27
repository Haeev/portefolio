'use client'

import { useEffect, useState, RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/lib/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type CounterOptions = {
  duration?: number
  suffix?: string
}

export const useCounterAnimation = (
  ref: RefObject<HTMLElement | null>,
  target: number,
  options: CounterOptions = {}
) => {
  const reducedMotion = useReducedMotion()
  const { duration = 1.5, suffix = '' } = options
  const [display, setDisplay] = useState(reducedMotion ? `${target}${suffix}` : `0${suffix}`)

  useEffect(() => {
    if (!ref.current) return

    if (reducedMotion) {
      setDisplay(`${target}${suffix}`)
      return
    }

    const obj = { val: 0 }
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
        onUpdate: () => {
          setDisplay(`${Math.round(obj.val)}${suffix}`)
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [ref, target, duration, suffix, reducedMotion])

  return display
}
