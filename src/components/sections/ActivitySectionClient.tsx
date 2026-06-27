'use client'

import { useEffect, useRef, useState } from 'react'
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
import type { GitHubActivityData, GitHubActivityStatsAvailability } from '@/lib/github/types'

type StatCounterProps = {
  label: string
  target: number
  suffix?: string
  available: boolean
  unavailableLabel: string
}

const StatCounter = ({
  label,
  target,
  suffix = '',
  available,
  unavailableLabel,
}: StatCounterProps) => {
  const counterRef = useRef<HTMLDivElement>(null)
  const display = useCounterAnimation(counterRef, target, { suffix })

  return (
    <div ref={counterRef} data-reveal className="flex flex-col gap-2">
      <span className="font-heading text-4xl font-bold text-primary md:text-5xl">
        {available ? display : unavailableLabel}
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
  statsAvailable,
  contributionData,
  repos,
  fetchedAt,
  source,
}: ActivitySectionClientProps) => {
  const t = useTranslations('activity')
  const locale = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveal(ref)
  const [updatedLabel, setUpdatedLabel] = useState('')

  const statKeys = ['commits', 'repos', 'stars', 'streak'] as const
  const streakSuffix = t('stats.streak.suffix')
  const unavailableLabel = t('unavailable')

  useEffect(() => {
    if (source === 'fallback') {
      setUpdatedLabel(t('fallbackUpdated'))
      return
    }

    if (source === 'partial') {
      setUpdatedLabel(t('partialUpdated'))
      return
    }

    setUpdatedLabel(t('updatedAt', { relativeTime: formatRelativeTime(fetchedAt, locale) }))
  }, [source, fetchedAt, locale, t])

  const showHeatmap = statsAvailable.heatmap && contributionData.some((week) =>
    week.some((level) => level > 0)
  )

  const statusLabel =
    source === 'live' ? t('live') : source === 'partial' ? t('partial') : t('degraded')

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
                  key={`${key}-${stats[key]}`}
                  label={t(`stats.${key}.label`)}
                  target={stats[key]}
                  suffix={key === 'streak' ? streakSuffix : ''}
                  available={statsAvailable[key as keyof GitHubActivityStatsAvailability]}
                  unavailableLabel={unavailableLabel}
                />
              ))}
            </div>

            <div data-reveal className="flex flex-col gap-4">
              {repos.length > 0 ? (
                repos.map((repo) => (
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
                ))
              ) : (
                <p className="font-body text-sm text-muted">{t('noRepos')}</p>
              )}
            </div>
          </div>

          <div data-reveal className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full bg-violet ${source === 'live' ? 'animate-pulse' : ''}`}
                />
                <span className="font-body text-[11px] font-medium uppercase tracking-label text-violet">
                  {statusLabel}
                </span>
              </div>
              <span className="font-body text-[11px] text-faint">@{GITHUB_USERNAME}</span>
            </div>
            <p className="font-body text-[11px] text-faint">{updatedLabel}</p>
            {showHeatmap ? (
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
            ) : (
              <p className="font-body text-sm text-muted">{t('heatmapUnavailable')}</p>
            )}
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
