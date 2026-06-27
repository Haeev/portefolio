import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing, type Locale } from '@/i18n/routing'
import { getSiteUrl } from '@/lib/siteUrl'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { Header } from '@/components/layout/Header'

type LocaleLayoutProps = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export const dynamicParams = false

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }))

const isValidLocale = (locale: string): locale is Locale =>
  routing.locales.includes(locale as Locale)

export const generateMetadata = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params

  if (!isValidLocale(locale)) {
    return { title: 'Not found' }
  }

  const t = await getTranslations({ locale, namespace: 'meta' })
  const siteUrl = getSiteUrl()

  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    openGraph: {
      title: t('openGraph.title'),
      description: t('openGraph.description'),
      siteName: t('openGraph.siteName'),
      locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      type: 'website',
      url: `${siteUrl}/${locale}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: t('openGraph.title'),
      description: t('openGraph.description'),
    },
  }
}

const LocaleLayout = async ({ children, params }: LocaleLayoutProps) => {
  const { locale } = await params

  if (!isValidLocale(locale)) {
    notFound()
  }

  setRequestLocale(locale)
  const messages = await getMessages()

  return (
    <NextIntlClientProvider messages={messages}>
      <SmoothScrollProvider>
        <Header />
        <main>{children}</main>
      </SmoothScrollProvider>
    </NextIntlClientProvider>
  )
}

export default LocaleLayout
