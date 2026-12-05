import type { AdventStage, Locale, LocalizedText } from '@domain/types';
import { LOCALE_META } from './config';
import { UI_TRANSLATIONS, type UiTranslationKey } from './ui';

export function t(locale: Locale, key: UiTranslationKey): string {
  return UI_TRANSLATIONS[locale][key];
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export function getHomeUrl(locale: Locale): string {
  return withBase(LOCALE_META[locale].homePath);
}

export function getWeekUrl(stage: AdventStage, locale: Locale): string {
  return withBase(`${LOCALE_META[locale].weekBasePath}/${stage.slug[locale]}/`);
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}
