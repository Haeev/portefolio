'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { SectionShell } from '@/components/ui/SectionShell'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { Hairline } from '@/components/ui/Hairline'
import { TagChip } from '@/components/ui/TagChip'
import { Reticle } from '@/components/ui/Reticle'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { useScrollReveal } from '@/lib/animations/useScrollReveal'
import { SECTION_IDS } from '@/lib/constants'
import { urlForImage } from '@/sanity/lib/image'
import type { ProjectListItem } from '@/sanity/lib/queries'

type ProjectRowProps = {
  number: string
  title: string
  pitch: string
  tags: string[]
  linkLabel: string
  href: string
  coverUrl?: string | null
  imageFirst?: boolean
}

const ProjectRow = ({
  number,
  title,
  pitch,
  tags,
  linkLabel,
  href,
  coverUrl,
  imageFirst = true,
}: ProjectRowProps) => {
  const imageBlock = (
    <div className="relative h-[280px] w-full shrink-0 overflow-hidden rounded-sharp lg:h-[420px] lg:w-[620px]">
      {coverUrl ? (
        <Image
          src={coverUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 620px"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#2A1640] via-raised to-deep" />
      )}
      <Reticle
        size="md"
        color="violet"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
      />
    </div>
  )

  return (
    <Link
      href={href}
      data-reveal
      className="group flex flex-col items-center gap-10 lg:flex-row lg:gap-[60px]"
    >
      {imageFirst && imageBlock}
      <div className="flex flex-1 flex-col gap-5">
        <span className="font-heading text-2xl text-faint">{number}</span>
        <h3 className="font-heading text-[clamp(1.75rem,4vw,2.5rem)] font-bold text-primary transition-colors group-hover:text-violet">
          {title}
        </h3>
        <p className="max-w-md font-body text-base leading-relaxed text-muted">{pitch}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TagChip key={tag} label={tag} />
          ))}
        </div>
        <span className="font-body text-[13px] uppercase tracking-nav text-violet">{linkLabel}</span>
      </div>
      {!imageFirst && imageBlock}
    </Link>
  )
}

type ProjectsSectionClientProps = {
  projects: ProjectListItem[]
}

export const ProjectsSectionClient = ({ projects }: ProjectsSectionClientProps) => {
  const t = useTranslations('projects')
  const locale = useLocale()
  const ref = useRef<HTMLDivElement>(null)
  useScrollReveal(ref)

  const countLabel = t('labelCount', { count: projects.length })

  return (
    <SectionShell id={SECTION_IDS.projects} className="relative px-6 py-24 md:px-20">
      <div ref={ref} className="mx-auto max-w-[1440px]">
        <div className="flex flex-col items-start justify-between gap-6 pb-10 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <SectionKicker>{t('kicker')}</SectionKicker>
            <h2 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-extrabold tracking-tight text-primary">
              {t('title')}
            </h2>
          </div>
          <Link
            href={`/${locale}/projets`}
            className="font-body text-[13px] font-medium uppercase tracking-nav text-muted transition-colors hover:text-primary"
          >
            {t('viewAll')}
          </Link>
        </div>
        <Hairline />
        {projects.length > 0 ? (
          <div className="flex flex-col gap-20 py-16">
            {projects.map((project, index) => (
              <ProjectRow
                key={project._id}
                number={`(${String(index + 1).padStart(2, '0')})`}
                title={project.title}
                pitch={project.pitch}
                tags={project.stack ?? []}
                linkLabel={t('viewProject')}
                href={`/${locale}/projets/${project.slug}`}
                coverUrl={urlForImage(project.cover, 1240, 840)}
                imageFirst={index !== 1}
              />
            ))}
          </div>
        ) : (
          <p className="py-16 font-body text-muted">{t('empty')}</p>
        )}
        <MicroLabel className="absolute bottom-10 left-6 md:left-10">{countLabel}</MicroLabel>
        <div className="absolute bottom-8 left-6 md:left-7">
          <Reticle size="sm" color="violet" />
        </div>
      </div>
    </SectionShell>
  )
}
