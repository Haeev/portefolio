import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { PortableTextRenderer } from '@/components/portable-text/PortableTextRenderer'
import { ProjectLinks } from '@/components/projects/ProjectLinks'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { TagChip } from '@/components/ui/TagChip'
import { Hairline } from '@/components/ui/Hairline'
import type { Locale } from '@/i18n/routing'
import { routing } from '@/i18n/routing'
import { urlForImage } from '@/sanity/lib/image'
import { getProjectBySlug, getProjectSlugs } from '@/sanity/lib/projects'

type ProjectDetailPageProps = {
  params: Promise<{ locale: string; slug: string }>
}

export const generateStaticParams = async () => {
  const slugs = await getProjectSlugs()

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  )
}

export const generateMetadata = async ({ params }: ProjectDetailPageProps) => {
  const { locale, slug } = await params
  const project = await getProjectBySlug(locale as Locale, slug)

  if (!project) {
    return { title: 'Project not found' }
  }

  return {
    title: project.title,
    description: project.pitch,
  }
}

const ProjectDetailPage = async ({ params }: ProjectDetailPageProps) => {
  const { locale, slug } = await params
  const t = await getTranslations({ locale, namespace: 'projectsPage' })
  const project = await getProjectBySlug(locale as Locale, slug)

  if (!project) {
    notFound()
  }

  const coverUrl = urlForImage(project.cover, 1600, 900)
  const statusLabel = t(`status.${project.status}`)

  return (
    <article className="px-6 py-32 md:px-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
        <Link
          href={`/${locale}/projets`}
          className="font-body text-sm uppercase tracking-nav text-violet transition-colors hover:text-primary"
        >
          {t('back')}
        </Link>

        <div className="flex flex-col gap-6">
          <SectionKicker>{t('kicker')}</SectionKicker>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-extrabold tracking-tight text-primary">
              {project.title}
            </h1>
            <span className="rounded-sharp border border-violet/30 px-3 py-1 font-body text-[11px] uppercase tracking-nav text-violet">
              {statusLabel}
            </span>
          </div>
          <p className="max-w-2xl font-body text-lg leading-relaxed text-muted">{project.pitch}</p>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sharp">
          {coverUrl ? (
            <Image
              src={coverUrl}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2A1640] via-raised to-deep" />
          )}
        </div>

        <Hairline />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="flex flex-col gap-10">
            {project.context && (
              <section className="flex flex-col gap-4">
                <h2 className="font-heading text-xl font-bold text-primary">{t('context')}</h2>
                <p className="font-body text-base leading-relaxed text-muted">{project.context}</p>
              </section>
            )}

            {project.description?.length > 0 && (
              <section className="flex flex-col gap-4">
                <h2 className="font-heading text-xl font-bold text-primary">{t('description')}</h2>
                <PortableTextRenderer value={project.description} />
              </section>
            )}

            {project.learnings?.length > 0 && (
              <section className="flex flex-col gap-4">
                <h2 className="font-heading text-xl font-bold text-primary">{t('learnings')}</h2>
                <PortableTextRenderer value={project.learnings} />
              </section>
            )}

            {project.images && project.images.length > 0 && (
              <section className="flex flex-col gap-4">
                <h2 className="font-heading text-xl font-bold text-primary">{t('gallery')}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.images.map((image, index) => {
                    const imageUrl = urlForImage(image, 800, 600)
                    if (!imageUrl) return null

                    return (
                      <div
                        key={`${project._id}-gallery-${index}`}
                        className="relative aspect-[4/3] overflow-hidden rounded-sharp"
                      >
                        <Image
                          src={imageUrl}
                          alt={`${project.title} — ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, 400px"
                        />
                      </div>
                    )
                  })}
                </div>
              </section>
            )}
          </div>

          <aside className="flex flex-col gap-8">
            {project.role && (
              <section className="flex flex-col gap-2">
                <h2 className="font-body text-[11px] uppercase tracking-nav text-faint">{t('role')}</h2>
                <p className="font-body text-base text-primary">{project.role}</p>
              </section>
            )}

            {project.stack?.length > 0 && (
              <section className="flex flex-col gap-3">
                <h2 className="font-body text-[11px] uppercase tracking-nav text-faint">{t('stack')}</h2>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <TagChip key={tag} label={tag} />
                  ))}
                </div>
              </section>
            )}

            <section className="flex flex-col gap-3">
              <h2 className="font-body text-[11px] uppercase tracking-nav text-faint">{t('links.title')}</h2>
              <ProjectLinks links={project.links} />
            </section>
          </aside>
        </div>
      </div>
    </article>
  )
}

export default ProjectDetailPage
