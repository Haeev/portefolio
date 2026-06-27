import type { PortableTextBlock } from '@portabletext/types'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

export type ProjectStatus = 'inProgress' | 'completed' | 'archived'

export type ProjectLinks = {
  repo?: string
  live?: string
  article?: string
}

export type ProjectListItem = {
  _id: string
  title: string
  pitch: string
  slug: string
  stack: string[]
  status: ProjectStatus
  featured: boolean
  order: number
  cover?: SanityImageSource
}

export type ProjectDetail = ProjectListItem & {
  context: string
  description: PortableTextBlock[]
  learnings: PortableTextBlock[]
  role?: string
  links?: ProjectLinks
  images?: SanityImageSource[]
}

const localizedFields = `
  "title": coalesce(title[$locale], title.fr, title.en),
  "pitch": coalesce(pitch[$locale], pitch.fr, pitch.en),
  "context": coalesce(context[$locale], context.fr, context.en),
  "description": coalesce(description[$locale], description.fr, description.en),
  "learnings": coalesce(learnings[$locale], learnings.fr, learnings.en),
`

const projectListProjection = `
  _id,
  ${localizedFields}
  "slug": slug.current,
  stack,
  status,
  featured,
  order,
  cover
`

const projectDetailProjection = `
  ${projectListProjection},
  role,
  links,
  images
`

export const featuredProjectsQuery = `
  *[_type == "project" && featured == true] | order(order asc)[0...$limit] {
    ${projectListProjection}
  }
`

export const allProjectsQuery = `
  *[_type == "project"] | order(order asc) {
    ${projectListProjection}
  }
`

export const projectBySlugQuery = `
  *[_type == "project" && slug.current == $slug][0] {
    ${projectDetailProjection}
  }
`

export const projectSlugsQuery = `
  *[_type == "project" && defined(slug.current)] {
    "slug": slug.current
  }
`
