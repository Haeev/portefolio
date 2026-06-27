'use client'

import { useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionShell } from '@/components/ui/SectionShell'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { Hairline } from '@/components/ui/Hairline'
import { TagChip } from '@/components/ui/TagChip'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { STACK_COLUMNS, SECTION_IDS } from '@/lib/constants'
import { useReducedMotion } from '@/lib/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const columnKeys = ['languages', 'frameworks', 'ai', 'infra'] as const

export const StackSection = () => {
  const t = useTranslations('stack')
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !ref.current) return

    const chips = ref.current.querySelectorAll('[data-stack-chip]')
    const ctx = gsap.context(() => {
      gsap.from(chips, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%',
          once: true,
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <SectionShell id={SECTION_IDS.stack} variant="raised" className="relative px-6 py-24 md:px-20">
      <div ref={ref} className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 pb-10">
          <SectionKicker>{t('kicker')}</SectionKicker>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-extrabold tracking-tight text-primary">
            {t('title')}
          </h2>
          <p className="font-body text-base text-muted">{t('subtitle')}</p>
        </div>
        <Hairline />
        <div className="grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {columnKeys.map((key, colIndex) => (
            <div
              key={key}
              className={`flex flex-col gap-5 ${colIndex > 0 ? 'lg:border-l lg:border-hairline lg:pl-10' : ''}`}
            >
              {key === 'infra' && (
                <SectionKicker className="mb-2">{t('infraCategory')}</SectionKicker>
              )}
              {STACK_COLUMNS[key].map((tag) => (
                <span key={tag} data-stack-chip>
                  <TagChip label={tag} />
                </span>
              ))}
            </div>
          ))}
        </div>
        <MicroLabel className="absolute bottom-10 left-6 md:left-10">{t('labelTools')}</MicroLabel>
        <MicroLabel className="absolute bottom-10 right-6 md:right-10">{t('labelCoords')}</MicroLabel>
      </div>
    </SectionShell>
  )
}
