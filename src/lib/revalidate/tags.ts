export const isAllowedRevalidateTag = (tag: unknown): tag is string => {
  if (typeof tag !== 'string' || !tag.length || tag.length > 120) return false
  if (tag === 'project' || tag === 'github-activity') return true
  if (tag.startsWith('project:') && tag.length > 'project:'.length) return true
  return false
}

export const sanitizeRevalidateTags = (tags: unknown): string[] => {
  if (!Array.isArray(tags)) return ['project']

  const allowed = tags.filter(isAllowedRevalidateTag)
  return allowed.length ? allowed : ['project']
}
