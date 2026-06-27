import { ActivitySectionClient } from '@/components/sections/ActivitySectionClient'
import { getGitHubActivity } from '@/lib/github/fetch'

export const ActivitySection = async () => {
  const activity = await getGitHubActivity()

  return <ActivitySectionClient {...activity} />
}
