'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { TagChip } from '@/components/ui/TagChip'
import { urlForImage } from '@/sanity/lib/image'
import type { ProjectListItem } from '@/sanity/lib/queries'

type ProjectCardProps = {
  project: ProjectListItem
  locale: string
}

export const ProjectCard = ({ project, locale }: ProjectCardProps) => {
  const t = useTranslations('projectsPage')
  const coverUrl = urlForImage(project.cover, 800, 500)
  const statusLabel = t(`status.${project.status}`)

  return (
    <Link
      href={`/${locale}/projets/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-sharp border border-white/5 bg-raised/40 transition-colors hover:border-violet/30"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A1640] via-raised to-deep" />
        )}
        <span className="absolute left-4 top-4 rounded-sharp bg-deep/80 px-2 py-1 font-body text-[11px] uppercase tracking-nav text-violet backdrop-blur-sm">
          {statusLabel}
        </span>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <h2 className="font-heading text-2xl font-bold text-primary transition-colors group-hover:text-violet">
          {project.title}
        </h2>
        <p className="font-body text-sm leading-relaxed text-muted">{project.pitch}</p>
        <div className="flex flex-wrap gap-2">
          {project.stack?.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </div>
        <span className="font-body text-[13px] uppercase tracking-nav text-violet">
          {t('viewProject')} →
        </span>
      </div>
    </Link>
  )
}
