export type GitHubActivityStats = {
  commits: number
  repos: number
  stars: number
  streak: number
}

export type GitHubRepoItem = {
  name: string
  description: string
  url: string
}

export type GitHubActivityData = {
  stats: GitHubActivityStats
  contributionData: number[][]
  repos: GitHubRepoItem[]
  fetchedAt: string
  source: 'live' | 'fallback'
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
