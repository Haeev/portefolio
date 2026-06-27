export type GitHubActivityStats = {
  commits: number
  repos: number
  stars: number
  streak: number
}

export type GitHubActivityStatsAvailability = {
  commits: boolean
  repos: boolean
  stars: boolean
  streak: boolean
  heatmap: boolean
}

export type GitHubRepoItem = {
  name: string
  description: string
  url: string
}

export type GitHubActivitySource = 'live' | 'partial' | 'fallback'

export type GitHubActivityData = {
  stats: GitHubActivityStats
  statsAvailable: GitHubActivityStatsAvailability
  contributionData: number[][]
  repos: GitHubRepoItem[]
  fetchedAt: string
  source: GitHubActivitySource
}

export type ContributionDay = {
  contributionCount: number
  date: string
}

export type ContributionWeek = {
  contributionDays: ContributionDay[]
}

export type GraphQLContributionsResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number
          weeks: ContributionWeek[]
        }
      }
    }
  }
  errors?: { message: string }[]
}

export type GitHubUserResponse = {
  public_repos: number
}

export type GitHubRepoResponse = {
  name: string
  description: string | null
  html_url: string
  stargazers_count: number
}
