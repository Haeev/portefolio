import { getLocale } from 'next-intl/server'
import { ProjectsSectionClient } from '@/components/sections/ProjectsSectionClient'
import { getFeaturedProjects } from '@/sanity/lib/projects'
import type { Locale } from '@/i18n/routing'

export const ProjectsSection = async () => {
  const locale = (await getLocale()) as Locale
  const projects = await getFeaturedProjects(locale, 4)

  return <ProjectsSectionClient projects={projects} />
}
