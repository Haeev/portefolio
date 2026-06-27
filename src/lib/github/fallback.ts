import type {
  GitHubActivityData,
  GitHubActivityStatsAvailability,
} from './types'
import { createEmptyHeatmap } from './emptyHeatmap'

const unavailableStats: GitHubActivityStatsAvailability = {
  commits: false,
  repos: false,
  stars: false,
  streak: false,
  heatmap: false,
}

export const getFallbackGitHubActivity = (): GitHubActivityData => ({
  stats: {
    commits: 0,
    repos: 0,
    stars: 0,
    streak: 0,
  },
  statsAvailable: unavailableStats,
  contributionData: createEmptyHeatmap(),
  repos: [],
  fetchedAt: new Date().toISOString(),
  source: 'fallback',
})
