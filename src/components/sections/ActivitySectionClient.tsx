'use client'

import { useMemo, useRef } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { SectionShell } from '@/components/ui/SectionShell'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { Hairline } from '@/components/ui/Hairline'
import { Reticle } from '@/components/ui/Reticle'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { useScrollReveal } from '@/lib/animations/useScrollReveal'
import { useCounterAnimation } from '@/lib/animations/useCounterAnimation'
import { CONTRIBUTION_LEVELS, GITHUB_USERNAME, SECTION_IDS } from '@/lib/constants'
import type { GitHubActivityData } from '@/lib/github/types'

type StatCounterProps = {
  label: string
  target: number
  suffix?: string
}

const StatCounter = ({ label, target, suffix = '' }: StatCounterProps) => {
  const counterRef = useRef<HTMLDivElement>(null)
  const display = useCounterAnimation(counterRef, target, { suffix })

  return (
    <div ref={counterRef} data-reveal className="flex flex-col gap-2">
      <span className="font-heading text-4xl font-bold text-primary md:text-5xl">
        {display}
      </span>
      <span className="font-body text-[11px] font-medium uppercase tracking-label text-faint">
        {label}
      </span>
    </div>
  )
}

const formatRelativeTime = (fetchedAt: string, locale: string) => {
  const diffMs = Date.now() - new Date(fetchedAt).getTime()
  const diffMinutes = Math.max(1, Math.round(diffMs / 60000))

  if (diffMinutes < 60) {
    return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(
      -diffMinutes,
      'minute'
    )
  }

  const diffHours = Math.round(diffMinutes / 60)

  if (diffHours < 24) {
    return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(
      -diffHours,
      'hour'
    )
  }

  const diffDays = Math.round(diffHours / 24)
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(
    -diffDays,
    'day'
  )
}

type ActivitySectionClientProps = GitHubActivityData

export const ActivitySectionClient = ({
  stats,
  contributionData,
  repos,
  fetchedAt,
  source,
}: ActivitySectionClientProps) => {
  const t = useTranslations('activity')
  const locale = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveal(ref)

  const statKeys = ['commits', 'repos', 'stars', 'streak'] as const
  const streakSuffix = t('stats.streak.suffix')

  const updatedLabel = useMemo(() => {
    if (source === 'fallback') return t('fallbackUpdated')

    const relativeTime = formatRelativeTime(fetchedAt, locale)
    return t('updatedAt', { relativeTime })
  }, [source, fetchedAt, locale, t])

  return (
    <SectionShell id={SECTION_IDS.activity} className="relative px-6 py-24 md:px-20">
      <div ref={ref} className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 pb-10">
          <SectionKicker>{t('kicker')}</SectionKicker>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-extrabold tracking-tight text-primary">
            {t('title')}
          </h2>
          <p className="font-body text-base text-muted">{t('subtitle')}</p>
        </div>
        <Hairline />

        <div className="grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-10">
            <div className="grid grid-cols-2 gap-8">
              {statKeys.map((key) => (
                <StatCounter
                  key={key}
                  label={t(`stats.${key}.label`)}
                  target={stats[key]}
                  suffix={key === 'streak' ? streakSuffix : ''}
                />
              ))}
            </div>

            <div data-reveal className="flex flex-col gap-4">
              {repos.map((repo) => (
                <Link
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-1 border-l-2 border-violet pl-4 transition-opacity hover:opacity-80"
                >
                  <span className="font-body text-sm font-semibold text-primary">
                    {repo.name}
                  </span>
                  <span className="font-body text-sm text-muted">{repo.description}</span>
                </Link>
              ))}
            </div>
          </div>

          <div data-reveal className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-violet" />
                <span className="font-body text-[11px] font-medium uppercase tracking-label text-violet">
                  {source === 'fallback' ? t('degraded') : t('live')}
                </span>
              </div>
              <span className="font-body text-[11px] text-faint">@{GITHUB_USERNAME}</span>
            </div>
            <p className="font-body text-[11px] text-faint">{updatedLabel}</p>
            <div className="overflow-x-auto">
              <div className="inline-flex flex-col gap-[3px]">
                {contributionData[0]?.map((_, dayIndex) => (
                  <div key={dayIndex} className="flex gap-[3px]">
                    {contributionData.map((week, weekIndex) => {
                      const level = week[dayIndex] ?? 0
                      return (
                        <div
                          key={weekIndex}
                          className="h-[11px] w-[11px] rounded-[1px]"
                          style={{ backgroundColor: CONTRIBUTION_LEVELS[level] }}
                        />
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <MicroLabel className="absolute bottom-10 left-6 md:left-10">{t('labelData')}</MicroLabel>
        <div className="absolute bottom-8 right-10">
          <Reticle size="sm" color="violet" />
        </div>
        <MicroLabel className="absolute bottom-10 right-6 md:right-10">{t('labelCoords')}</MicroLabel>
      </div>
    </SectionShell>
  )
}
