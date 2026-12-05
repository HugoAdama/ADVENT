import type { AdventStage, Locale, LocalizedText } from '@domain/types';
import { LOCALE_META } from './config';
import { UI_TRANSLATIONS, type UiTranslationKey } from './ui';

export function t(locale: Locale, key: UiTranslationKey): string {
  return UI_TRANSLATIONS[locale][key];
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function getHomeUrl(locale: Locale): string {
  return LOCALE_META[locale].homePath;
}

export function getWeekUrl(stage: AdventStage, locale: Locale): string {
  return `${LOCALE_META[locale].weekBasePath}/${stage.slug[locale]}/`;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}
