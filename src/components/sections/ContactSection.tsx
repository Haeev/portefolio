'use client'

import { useEffect, useRef } from 'react'
import { useTranslations } from 'next-intl'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionShell } from '@/components/ui/SectionShell'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { Reticle } from '@/components/ui/Reticle'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { CONTACT_TRAJECTORY_PATH, EMAIL, SOCIAL_LINKS, SECTION_IDS } from '@/lib/constants'
import { useReducedMotion } from '@/lib/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export const ContactSection = () => {
  const t = useTranslations('contact')
  const pathRef = useRef<SVGPathElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !pathRef.current || !sectionRef.current) return

    const path = pathRef.current
    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <SectionShell id={SECTION_IDS.contact} className="relative overflow-hidden px-6 py-32 md:px-20">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d={CONTACT_TRAJECTORY_PATH}
          fill="none"
          stroke="#F51934"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="opacity-30"
        />
      </svg>

      <div ref={sectionRef} className="relative z-[1] mx-auto max-w-[1440px]">
        <SectionKicker>{t('kicker')}</SectionKicker>
        <h2 className="mt-8 font-heading text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-none tracking-tight text-primary">
          {t('title')}
        </h2>
        <p className="mt-8 font-body text-lg text-muted">{t('subtitle')}</p>

        <div className="relative mt-10 flex items-start gap-6">
          <Reticle size="lg" color="red" className="hidden shrink-0 md:block" />
          <a
            href={`mailto:${EMAIL}`}
            className="font-heading text-[clamp(1.5rem,4vw,2.5rem)] font-semibold text-violet transition-opacity hover:opacity-80"
          >
            {EMAIL}
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-semibold uppercase tracking-nav text-primary hover:text-violet"
          >
            {t('github')}
          </a>
          <span className="h-3.5 w-px bg-hairline" />
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-semibold uppercase tracking-nav text-primary hover:text-violet"
          >
            {t('linkedin')}
          </a>
          <span className="h-3.5 w-px bg-hairline" />
          <a
            href={SOCIAL_LINKS.x}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm font-semibold uppercase tracking-nav text-primary hover:text-violet"
          >
            {t('x')}
          </a>
        </div>

        <div className="absolute -bottom-16 left-0 flex items-center gap-2">
          <MicroLabel>{t('available')}</MicroLabel>
          <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
        </div>
        <MicroLabel className="absolute -bottom-16 right-0">{t('timezone')}</MicroLabel>
      </div>
    </SectionShell>
  )
}
