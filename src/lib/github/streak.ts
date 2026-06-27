import type { ContributionDay } from './types'

const toDateKey = (date: string) => date.slice(0, 10)

export const computeCurrentStreak = (days: ContributionDay[]): number => {
  if (!days.length) return 0

  const byDate = new Map<string, number>()
  for (const day of days) {
    if (!day.date) continue
    byDate.set(toDateKey(day.date), day.contributionCount)
  }

  const today = new Date()
  const todayKey = toDateKey(today.toISOString())
  const yesterday = new Date(today)
  yesterday.setUTCDate(yesterday.getUTCDate() - 1)
  const yesterdayKey = toDateKey(yesterday.toISOString())

  const todayCount = byDate.get(todayKey) ?? 0
  const yesterdayCount = byDate.get(yesterdayKey) ?? 0

  let anchorKey: string | null = null

  if (todayCount > 0) {
    anchorKey = todayKey
  } else if (yesterdayCount > 0) {
    anchorKey = yesterdayKey
  } else {
    return 0
  }

  let streak = 0
  let cursor = anchorKey

  while (cursor && (byDate.get(cursor) ?? 0) > 0) {
    streak += 1
    const previous = new Date(`${cursor}T00:00:00Z`)
    previous.setUTCDate(previous.getUTCDate() - 1)
    cursor = toDateKey(previous.toISOString())
  }

  return streak
}
