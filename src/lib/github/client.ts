const GITHUB_API = 'https://api.github.com'
const REVALIDATE_SECONDS = 3600

export const githubFetch = (url: string, init: RequestInit = {}) => {
  const token = process.env.GITHUB_TOKEN

  return fetch(url, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
    next: {
      revalidate: REVALIDATE_SECONDS,
      tags: ['github-activity'],
    },
  })
}

export const githubRestUrl = (path: string) => `${GITHUB_API}${path}`
