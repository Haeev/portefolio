export const contributionCountToLevel = (count: number): number => {
  if (count <= 0) return 0
  if (count === 1) return 1
  if (count <= 3) return 2
  if (count <= 6) return 3
  return 4
}

export const WEEKS_TO_DISPLAY = 52
export const DAYS_PER_WEEK = 7
