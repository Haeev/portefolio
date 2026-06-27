import type { ContributionDay } from './types'

export const computeCurrentStreak = (days: ContributionDay[]): number => {
  if (!days.length) return 0

  const sorted = [...days].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  let streak = 0
  let started = false

  for (const day of sorted) {
    if (day.contributionCount > 0) {
      streak += 1
      started = true
      continue
    }

    if (started) break
  }

  return streak
}
