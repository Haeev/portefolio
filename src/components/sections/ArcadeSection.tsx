'use client'

import { useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import Link from 'next/link'
import { SectionShell } from '@/components/ui/SectionShell'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { Hairline } from '@/components/ui/Hairline'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { useScrollReveal } from '@/lib/animations/useScrollReveal'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { SECTION_IDS } from '@/lib/constants'

export const ArcadeSection = () => {
  const t = useTranslations('arcade')
  const locale = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  useScrollReveal(ref)

  return (
    <SectionShell id={SECTION_IDS.arcade} className="relative px-6 py-24 md:px-20">
      <div ref={ref} className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 pb-10">
          <SectionKicker>{t('kicker')}</SectionKicker>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-extrabold tracking-tight text-primary">
            {t('title')}
          </h2>
          <p className="font-body text-base text-muted">{t('subtitle')}</p>
        </div>
        <Hairline />

        <div data-reveal className="flex flex-col items-center gap-6 py-10">
          <div className="relative h-[440px] w-full max-w-[1000px] overflow-hidden rounded border border-violet bg-black">
            <span className="absolute left-5 top-3.5 font-body text-xs font-semibold uppercase tracking-nav text-primary">
              {t('level')}
            </span>
            <span className="absolute right-5 top-3.5 font-body text-xs font-semibold uppercase tracking-nav text-primary">
              {t('score')}
            </span>
            <div className="absolute inset-x-0 top-[38px] h-px bg-hairline opacity-30" />

            {[143, 286, 429, 571, 714, 857].map((left) => (
              <div
                key={left}
                className="absolute bottom-0 top-0 w-px bg-faint opacity-[0.08]"
                style={{ left: `${(left / 1000) * 100}%` }}
              />
            ))}

            <div className="absolute bottom-6 left-[2%] right-[2%] h-[3px] bg-violet shadow-[0_0_12px_2px_rgba(171,25,245,0.4)]" />
            <div className="absolute left-[8%] top-[320px] h-[3px] w-[180px] bg-violet shadow-[0_0_12px_2px_rgba(171,25,245,0.4)]" />
            <div className="absolute left-[35%] top-[260px] h-[3px] w-[150px] bg-[#00E5FF] shadow-[0_0_12px_2px_rgba(0,229,255,0.4)]" />
            <div className="absolute left-[58%] top-[330px] h-[3px] w-[200px] bg-violet shadow-[0_0_12px_2px_rgba(171,25,245,0.4)]" />
            <div className="absolute left-[75%] top-[200px] h-[3px] w-[120px] bg-violet shadow-[0_0_12px_2px_rgba(171,25,245,0.4)]" />

            <div className="absolute left-[12%] top-[290px] h-8 w-8 bg-violet shadow-[0_0_16px_#AB19F5]" />
            <div className="absolute left-[85%] top-[280px] h-10 w-10 rounded-full border-2 border-red bg-transparent shadow-[0_0_16px_#F51934]" />

            {!reducedMotion && (
              <>
                <span className="arcade-particle absolute left-[20%] top-[40%] h-1 w-1 rounded-full bg-violet" />
                <span className="arcade-particle absolute left-[60%] top-[30%] h-1 w-1 rounded-full bg-[#00E5FF] animation-delay-500" />
                <span className="arcade-particle absolute left-[45%] top-[50%] h-1 w-1 rounded-full bg-violet animation-delay-1000" />
              </>
            )}
          </div>

          <p className="font-body text-sm text-faint">{t('previewNote')}</p>
          <Link
            href={`/${locale}/play`}
            className="inline-flex items-center justify-center rounded-sharp border border-hairline px-6 py-3 font-body text-[13px] font-medium uppercase tracking-nav text-muted transition-colors hover:border-violet hover:text-violet"
          >
            {t('comingSoon')}
          </Link>
        </div>

        <MicroLabel className="absolute bottom-10 left-6 md:left-10">{t('labelGame')}</MicroLabel>
      </div>
    </SectionShell>
  )
}
