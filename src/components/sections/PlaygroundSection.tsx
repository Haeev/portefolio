'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'
import { PlaygroundSkeleton } from '@/components/playground/PlaygroundSkeleton'
import { SectionShell } from '@/components/ui/SectionShell'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { Hairline } from '@/components/ui/Hairline'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { useScrollReveal } from '@/lib/animations/useScrollReveal'
import { SECTION_IDS } from '@/lib/constants'

const PlaygroundSandpack = dynamic(
  () =>
    import('@/components/playground/PlaygroundSandpack').then(
      (mod) => mod.PlaygroundSandpack
    ),
  {
    ssr: false,
    loading: () => <PlaygroundSkeleton />,
  }
)

export const PlaygroundSection = () => {
  const t = useTranslations('playground')
  const ref = useRef<HTMLDivElement>(null)
  const loadRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  useScrollReveal(ref)

  useEffect(() => {
    const node = loadRef.current
    if (!node || shouldLoad) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [shouldLoad])

  return (
    <SectionShell id={SECTION_IDS.playground} variant="raised" className="relative px-6 py-24 md:px-20">
      <div ref={ref} className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 pb-10">
          <SectionKicker>{t('kicker')}</SectionKicker>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-extrabold tracking-tight text-primary">
            {t('title')}
          </h2>
          <p className="font-body text-base text-muted">{t('subtitle')}</p>
        </div>
        <Hairline />

        <div ref={loadRef}>{shouldLoad ? <PlaygroundSandpack /> : <PlaygroundSkeleton />}</div>

        <MicroLabel className="absolute bottom-10 left-6 md:left-10">{t('labelLive')}</MicroLabel>
      </div>
    </SectionShell>
  )
}
