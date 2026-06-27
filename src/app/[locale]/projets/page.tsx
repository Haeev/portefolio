import { getTranslations } from 'next-intl/server'
import { SectionKicker } from '@/components/ui/SectionKicker'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { Hairline } from '@/components/ui/Hairline'
import type { Locale } from '@/i18n/routing'
import { getAllProjects } from '@/sanity/lib/projects'

type ProjetsPageProps = {
  params: Promise<{ locale: string }>
}

export const generateMetadata = async ({ params }: ProjetsPageProps) => {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projectsPage' })

  return {
    title: t('meta.title'),
    description: t('meta.description'),
  }
}

const ProjetsPage = async ({ params }: ProjetsPageProps) => {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projectsPage' })
  const projects = await getAllProjects(locale as Locale)

  return (
    <div className="px-6 py-32 md:px-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
        <div className="flex flex-col gap-4">
          <SectionKicker>{t('kicker')}</SectionKicker>
          <h1 className="font-heading text-[clamp(2.5rem,6vw,4rem)] font-extrabold tracking-tight text-primary">
            {t('title')}
          </h1>
          <p className="max-w-xl font-body text-base leading-relaxed text-muted">{t('subtitle')}</p>
        </div>

        <Hairline />

        {projects.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="font-body text-muted">{t('empty')}</p>
        )}
      </div>
    </div>
  )
}

export default ProjetsPage
