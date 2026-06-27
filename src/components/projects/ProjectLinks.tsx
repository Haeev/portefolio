'use client'

import { useTranslations } from 'next-intl'
import { isSafeExternalUrl } from '@/lib/safeUrl'
import type { ProjectLinks as ProjectLinksType } from '@/sanity/lib/queries'

type ProjectLinksProps = {
  links?: ProjectLinksType
}

export const ProjectLinks = ({ links }: ProjectLinksProps) => {
  const t = useTranslations('projectsPage')

  if (!links) return null

  const items = [
    { key: 'repo', href: links.repo, label: t('links.repo') },
    { key: 'live', href: links.live, label: t('links.live') },
    { key: 'article', href: links.article, label: t('links.article') },
  ].filter((item) => isSafeExternalUrl(item.href))

  if (!items.length) return null

  return (
    <div className="flex flex-wrap gap-4">
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-[13px] uppercase tracking-nav text-violet transition-colors hover:text-primary"
        >
          {item.label} →
        </a>
      ))}
    </div>
  )
}
