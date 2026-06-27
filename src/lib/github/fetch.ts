import { GITHUB_USERNAME } from '@/lib/constants'
import { githubFetch, githubRestUrl } from './client'
import { getFallbackGitHubActivity } from './fallback'
import { contributionCountToLevel, DAYS_PER_WEEK, WEEKS_TO_DISPLAY } from './levels'
import { CONTRIBUTIONS_QUERY } from './queries'
import { computeCurrentStreak } from './streak'
import type {
  GitHubActivityData,
  GitHubRepoResponse,
  GitHubUserResponse,
  GraphQLContributionsResponse,
} from './types'

import type { ContributionWeek } from './types'

const flattenContributionDays = (weeks: ContributionWeek[]) =>
  weeks.flatMap((week) => week.contributionDays)

const buildContributionMatrix = (weeks: ContributionWeek[]): number[][] => {
  const trimmedWeeks = weeks.slice(-WEEKS_TO_DISPLAY)

  const matrix = trimmedWeeks.map((week) => {
    const days = week.contributionDays.slice(0, DAYS_PER_WEEK)

    while (days.length < DAYS_PER_WEEK) {
      days.push({ contributionCount: 0, date: '' })
    }

    return days.map((day) => contributionCountToLevel(day.contributionCount))
  })

  while (matrix.length < WEEKS_TO_DISPLAY) {
    matrix.unshift(Array.from({ length: DAYS_PER_WEEK }, () => 0))
  }

  return matrix.slice(-WEEKS_TO_DISPLAY)
}

const fetchUserPublicRepos = async (username: string): Promise<number> => {
  const response = await githubFetch(githubRestUrl(`/users/${username}`))

  if (!response.ok) {
    throw new Error(`GitHub user fetch failed: ${response.status}`)
  }

  const user = (await response.json()) as GitHubUserResponse
  return user.public_repos
}

const fetchTotalStars = async (username: string): Promise<number> => {
  let page = 1
  let totalStars = 0

  while (page <= 10) {
    const response = await githubFetch(
      githubRestUrl(
        `/users/${username}/repos?per_page=100&type=owner&page=${page}&sort=updated`
      )
    )

    if (!response.ok) {
      throw new Error(`GitHub repos fetch failed: ${response.status}`)
    }

    const repos = (await response.json()) as GitHubRepoResponse[]
    if (!repos.length) break

    totalStars += repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)

    if (repos.length < 100) break
    page += 1
  }

  return totalStars
}

const fetchRecentRepos = async (username: string) => {
  const response = await githubFetch(
    githubRestUrl(
      `/users/${username}/repos?sort=pushed&direction=desc&per_page=3&type=owner`
    )
  )

  if (!response.ok) {
    throw new Error(`GitHub recent repos fetch failed: ${response.status}`)
  }

  const repos = (await response.json()) as GitHubRepoResponse[]

  return repos.map((repo) => ({
    name: repo.name,
    description: repo.description ?? '',
    url: repo.html_url,
  }))
}

const fetchContributions = async (username: string) => {
  const response = await githubFetch(githubRestUrl('/graphql'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: CONTRIBUTIONS_QUERY,
      variables: { username },
    }),
  })

  if (!response.ok) {
    throw new Error(`GitHub GraphQL fetch failed: ${response.status}`)
  }

  const payload = (await response.json()) as GraphQLContributionsResponse

  if (payload.errors?.length) {
    throw new Error(payload.errors.map((error) => error.message).join(', '))
  }

  const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar

  if (!calendar) {
    throw new Error('GitHub contributions calendar missing from response')
  }

  const allDays = flattenContributionDays(calendar.weeks)

  return {
    commits: calendar.totalContributions,
    streak: computeCurrentStreak(allDays),
    contributionData: buildContributionMatrix(calendar.weeks),
  }
}

export const getGitHubActivity = async (): Promise<GitHubActivityData> => {
  const fallback = getFallbackGitHubActivity()

  try {
    const [repos, stars, recentRepos] = await Promise.all([
      fetchUserPublicRepos(GITHUB_USERNAME),
      fetchTotalStars(GITHUB_USERNAME),
      fetchRecentRepos(GITHUB_USERNAME),
    ])

    let contributions: Awaited<ReturnType<typeof fetchContributions>> | null = null

    try {
      contributions = await fetchContributions(GITHUB_USERNAME)
    } catch (error) {
      console.error('GitHub GraphQL contributions failed:', error)
    }

    if (!contributions) {
      return {
        stats: {
          commits: fallback.stats.commits,
          repos,
          stars,
          streak: fallback.stats.streak,
        },
        contributionData: fallback.contributionData,
        repos: recentRepos.length > 0 ? recentRepos : fallback.repos,
        fetchedAt: new Date().toISOString(),
        source: 'fallback',
      }
    }

    return {
      stats: {
        commits: contributions.commits,
        repos,
        stars,
        streak: contributions.streak,
      },
      contributionData: contributions.contributionData,
      repos: recentRepos,
      fetchedAt: new Date().toISOString(),
      source: 'live',
    }
  } catch (error) {
    console.error('GitHub activity fetch failed, using fallback:', error)
    return fallback
  }
}
