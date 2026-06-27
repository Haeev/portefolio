'use client'

import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { Hairline } from '@/components/ui/Hairline'
import { Reticle } from '@/components/ui/Reticle'
import { MicroLabel } from '@/components/ui/MicroLabel'
import { getHomeSectionHref, SECTION_IDS } from '@/lib/constants'

export const FooterSection = () => {
  const t = useTranslations('footer')
  const locale = useLocale()
  const pathname = usePathname()
  const otherLocale = locale === 'fr' ? 'en' : 'fr'

  const navLinks = [
    { href: getHomeSectionHref(locale, SECTION_IDS.projects), label: t('projects') },
    { href: getHomeSectionHref(locale, SECTION_IDS.stack), label: t('stack') },
    { href: getHomeSectionHref(locale, SECTION_IDS.contact), label: t('contact') },
  ]

  return (
    <footer className="relative bg-deep px-6 py-10 md:px-20">
      <Hairline />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 pt-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <span className="font-heading text-lg font-bold text-primary">{t('name')}</span>
            <MicroLabel>{t('location')}</MicroLabel>
          </div>

          <nav className="flex flex-wrap gap-6" aria-label="Navigation pied de page">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-xs font-medium uppercase tracking-nav text-muted transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <Link
              href={pathname}
              locale={otherLocale}
              className="font-body text-xs font-medium uppercase tracking-nav text-muted transition-colors hover:text-violet"
            >
              {t('langSwitch')}
            </Link>
          </nav>

          <Reticle size="sm" color="violet" />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline pt-6 md:flex-row md:items-center">
          <MicroLabel>{t('technical')}</MicroLabel>
          <MicroLabel>{t('coords')}</MicroLabel>
          <span className="font-body text-[10px] font-semibold text-violet">{t('signature')}</span>
        </div>
      </div>
    </footer>
  )
}
