import type { Locale } from '@/i18n/routing'

export type LocaleField<T> = {
  fr?: T
  en?: T
}

export const pickLocale = <T>(
  field: LocaleField<T> | null | undefined,
  locale: Locale
): T | undefined => {
  if (!field) return undefined

  if (locale === 'fr') {
    return field.fr ?? field.en
  }

  return field.en ?? field.fr
}

export const pickLocaleString = (
  field: LocaleField<string> | null | undefined,
  locale: Locale
): string => pickLocale(field, locale) ?? ''

export const pickLocaleBlocks = (
  field: LocaleField<unknown[]> | null | undefined,
  locale: Locale
): unknown[] => pickLocale(field, locale) ?? []
