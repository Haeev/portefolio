'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TRAJECTORY_PATH } from '@/lib/constants'
import { Reticle } from '@/components/ui/Reticle'
import { useReducedMotion } from '@/lib/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export const HeroPrecisionOverlay = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const reticleRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !reticleRef.current) return

    let targetX = window.innerWidth * 0.62
    let targetY = window.innerHeight * 0.45
    let currentX = targetX
    let currentY = targetY
    let rafId = 0

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate(${currentX - 72}px, ${currentY - 72}px)`
      }
      rafId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    rafId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafId)
    }
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion || !gridRef.current || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(gridRef.current, {
        y: 30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <div ref={gridRef} className="absolute inset-0">
        <div className="absolute left-0 right-0 top-[45%] h-px bg-hairline" />
        <div className="absolute bottom-0 left-[62%] top-0 w-px bg-hairline" />
      </div>
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d={TRAJECTORY_PATH} fill="none" stroke="#F51934" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {!reducedMotion && (
        <div ref={reticleRef} className="absolute left-0 top-0 will-change-transform">
          <Reticle size="lg" color="muted" />
        </div>
      )}
    </div>
  )
}
