import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { SectionKicker } from '@/components/ui/SectionKicker'

type StubPageProps = {
  params: Promise<{ locale: string }>
}

const PlayPage = async ({ params }: StubPageProps) => {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'stubs.play' })

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6 py-32 text-center">
      <SectionKicker>{'// STUB'}</SectionKicker>
      <h1 className="font-heading text-4xl font-extrabold text-primary">{t('title')}</h1>
      <p className="max-w-md font-body text-muted">{t('message')}</p>
      <Link
        href={`/${locale}`}
        className="font-body text-sm uppercase tracking-nav text-violet hover:opacity-80"
      >
        {t('back')}
      </Link>
    </div>
  )
}

export default PlayPage
