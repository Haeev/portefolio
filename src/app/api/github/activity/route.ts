import { NextResponse } from 'next/server'
import { getGitHubActivity } from '@/lib/github/fetch'

export async function GET(request: Request) {
  const secret = process.env.INTERNAL_API_SECRET

  if (secret) {
    const auth = request.headers.get('authorization')
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }
  }

  const data = await getGitHubActivity()

  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
