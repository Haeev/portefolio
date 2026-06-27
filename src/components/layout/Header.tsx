'use client'

import { useEffect, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import { getHomeSectionHref, SECTION_IDS } from '@/lib/constants'

export const Header = () => {
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const otherLocale = locale === 'fr' ? 'en' : 'fr'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleToggleMenu = () => setMenuOpen((prev) => !prev)
  const handleCloseMenu = () => setMenuOpen(false)

  const navLinks = [
    { href: getHomeSectionHref(locale, SECTION_IDS.projects), label: t('projects') },
    { href: getHomeSectionHref(locale, SECTION_IDS.stack), label: t('stack') },
    { href: getHomeSectionHref(locale, SECTION_IDS.contact), label: t('contact') },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-deep/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-10">
        <Link href="/" className="flex items-center gap-3" onClick={handleCloseMenu}>
          <span className="flex h-6 w-6 items-center justify-center border border-violet text-[10px] font-semibold text-violet">
            LN
          </span>
          <span className="hidden font-body text-[15px] font-semibold text-primary sm:inline">
            {t('name')}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-body text-[13px] font-medium uppercase tracking-nav text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <Link
            href={pathname}
            locale={otherLocale}
            className="font-body text-[12px] font-medium uppercase tracking-nav text-muted transition-colors hover:text-violet"
          >
            {t('langSwitch')}
          </Link>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
            <span className="font-body text-[12px] font-medium uppercase tracking-nav text-muted">
              {t('available')}
            </span>
          </div>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          onClick={handleToggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t('menuClose') : t('menuOpen')}
        >
          <span className={`h-px w-5 bg-primary transition-transform ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-px w-5 bg-primary transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-px w-5 bg-primary transition-transform ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-hairline bg-deep/95 px-6 py-6 backdrop-blur-md lg:hidden"
          aria-label="Navigation mobile"
        >
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block font-body text-[13px] font-medium uppercase tracking-nav text-muted"
                  onClick={handleCloseMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href={pathname}
                locale={otherLocale}
                className="block font-body text-[13px] font-medium uppercase tracking-nav text-violet"
                onClick={handleCloseMenu}
              >
                {t('langSwitch')}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
