const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:'])

export const isSafeExternalUrl = (href: string | null | undefined): href is string => {
  if (!href) return false

  try {
    const url = new URL(href, 'https://example.com')
    return ALLOWED_PROTOCOLS.has(url.protocol)
  } catch {
    return false
  }
}
