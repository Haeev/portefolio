import { DAYS_PER_WEEK, WEEKS_TO_DISPLAY } from './levels'

export const createEmptyHeatmap = (): number[][] =>
  Array.from({ length: WEEKS_TO_DISPLAY }, () =>
    Array.from({ length: DAYS_PER_WEEK }, () => 0)
  )
