import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { sanitizeRevalidateTags } from '@/lib/revalidate/tags'

type WebhookPayload = {
  tags?: string[]
}

export async function POST(request: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      request,
      process.env.SANITY_REVALIDATE_SECRET
    )

    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
    }

    const tags = sanitizeRevalidateTags(body?.tags)

    for (const tag of tags) {
      revalidateTag(tag)
    }

    return NextResponse.json({ revalidated: true, tags })
  } catch (error) {
    console.error('Sanity revalidate webhook error:', error)
    return NextResponse.json(
      { message: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}
