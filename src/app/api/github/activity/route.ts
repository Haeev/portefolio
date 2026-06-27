import { NextResponse } from 'next/server'
import { getGitHubActivity } from '@/lib/github/fetch'

export async function GET() {
  const data = await getGitHubActivity()

  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  })
}
