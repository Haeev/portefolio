import createImageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { client } from './client'

const builder = createImageUrlBuilder(client)

export const urlFor = (source: SanityImageSource) => builder.image(source)

export const urlForImage = (
  source: SanityImageSource | null | undefined,
  width: number,
  height?: number
) => {
  if (!source) return null

  let imageBuilder = builder.image(source).auto('format').width(width)

  if (height) {
    imageBuilder = imageBuilder.height(height)
  }

  return imageBuilder.url()
}
