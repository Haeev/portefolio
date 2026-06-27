import type { GitHubActivityData } from './types'

const fallbackContributionData: number[][] = Array.from({ length: 52 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => {
    const seed = (week * 7 + day) % 13
    if (seed < 5) return 0
    if (seed < 8) return 1
    if (seed < 10) return 2
    if (seed < 12) return 3
    return 4
  })
)

export const getFallbackGitHubActivity = (): GitHubActivityData => ({
  stats: {
    commits: 1284,
    repos: 37,
    stars: 112,
    streak: 23,
  },
  contributionData: fallbackContributionData,
  repos: [
    {
      name: 'sonar-v2',
      description: 'AI-native prospecting pipeline',
      url: 'https://github.com/Haeev/sonar-v2',
    },
    {
      name: 'eslint-plugin-purist',
      description: 'Strict & consistent ESLint plugin',
      url: 'https://github.com/Haeev/eslint-plugin-purist',
    },
    {
      name: 'nowakowski.dev',
      description: 'Agency site + mockup prospecting',
      url: 'https://github.com/Haeev/nowakowski.dev',
    },
  ],
  fetchedAt: new Date().toISOString(),
  source: 'fallback',
})
