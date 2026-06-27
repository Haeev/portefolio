import type { Locale } from '@/i18n/routing'
import { sanityFetch } from './fetch'
import {
  allProjectsQuery,
  featuredProjectsQuery,
  projectBySlugQuery,
  projectSlugsQuery,
  type ProjectDetail,
  type ProjectListItem,
} from './queries'

export const getFeaturedProjects = async (
  locale: Locale,
  limit = 4
): Promise<ProjectListItem[]> =>
  sanityFetch<ProjectListItem[]>({
    query: featuredProjectsQuery,
    params: { locale, limit },
    tags: ['project'],
  })

export const getAllProjects = async (
  locale: Locale
): Promise<ProjectListItem[]> =>
  sanityFetch<ProjectListItem[]>({
    query: allProjectsQuery,
    params: { locale },
    tags: ['project'],
  })

export const getProjectBySlug = async (
  locale: Locale,
  slug: string
): Promise<ProjectDetail | null> =>
  sanityFetch<ProjectDetail | null>({
    query: projectBySlugQuery,
    params: { locale, slug },
    tags: ['project', `project:${slug}`],
  })

export const getProjectSlugs = async (): Promise<string[]> => {
  const results = await sanityFetch<{ slug: string }[]>({
    query: projectSlugsQuery,
    tags: ['project'],
  })

  return results.map((item) => item.slug)
}
