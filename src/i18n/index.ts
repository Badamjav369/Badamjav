import en, { type Content } from './en';
import mn from './mn';

export type { Content, Project, Hobby, Layer, Material } from './en';

const dictionaries = { en, mn } satisfies Record<string, Content>;

export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];
export const defaultLocale: Locale = 'en';

/** Short names shown in the language switch. */
export const localeLabels: Record<Locale, string> = { en: 'EN', mn: 'МН' };

export function getContent(locale: Locale = defaultLocale): Content {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/**
 * The URL of a page in a given language.
 * English lives at the root ("/work/x/"), Mongolian under "/mn" ("/mn/work/x/").
 */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
}
