import type { Locale } from '@domain/types';

export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALES: readonly Locale[] = ['es', 'en'] as const;

export const LOCALE_META: Record<
  Locale,
  {
    code: Locale;
    htmlLang: string;
    label: string;
    shortLabel: string;
    homePath: string;
    weekBasePath: string;
  }
> = {
  es: {
    code: 'es',
    htmlLang: 'es',
    label: 'Español',
    shortLabel: 'ES',
    homePath: '/',
    weekBasePath: '/semana',
  },
  en: {
    code: 'en',
    htmlLang: 'en',
    label: 'English',
    shortLabel: 'EN',
    homePath: '/en/',
    weekBasePath: '/en/week',
  },
};
