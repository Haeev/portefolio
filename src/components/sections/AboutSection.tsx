'use client'

import { useTranslations } from 'next-intl'
import { Volume2 } from 'lucide-react'
import { SectionShell } from '@/components/ui/SectionShell'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { Hairline } from '@/components/ui/Hairline'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { SECTION_IDS } from '@/lib/constants'

export const AboutSection = () => {
  const t = useTranslations('about')

  return (
    <SectionShell id={SECTION_IDS.about} variant="raised" className="relative px-6 py-24 md:px-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="pb-8">
          <SectionKicker>{t('kicker')}</SectionKicker>
        </div>
        <Hairline />
        <div className="max-w-2xl py-16">
          <blockquote className="font-heading text-[clamp(1.5rem,4vw,2rem)] font-bold leading-snug tracking-tight text-primary">
            {t('quote')}
          </blockquote>
          <div className="mt-7 flex flex-col gap-7">
            <p className="font-body text-[17px] leading-relaxed text-muted">{t('para1')}</p>
            <p className="font-body text-[17px] leading-relaxed text-muted">{t('para2')}</p>
            <p className="font-body text-[17px] leading-relaxed text-muted">{t('para3')}</p>
          </div>
        </div>

        <button
          type="button"
          className="absolute bottom-10 right-6 flex items-center gap-2 md:right-10"
          aria-label={t('sound')}
          tabIndex={0}
        >
          <Volume2 className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
          <MicroLabel>{t('sound')}</MicroLabel>
        </button>
        <MicroLabel className="absolute bottom-10 left-6 md:left-10">{t('labelLocation')}</MicroLabel>
        <MicroLabel className="absolute bottom-10 right-24 md:right-32">{t('labelCoords')}</MicroLabel>
      </div>
    </SectionShell>
  )
}
