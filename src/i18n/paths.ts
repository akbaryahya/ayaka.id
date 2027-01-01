import type { Locale } from './types';

export const SITE_URL = 'https://ayaka.id';

/**
 * Normalizes a route path so it always starts and ends with a slash ("/", "/about/").
 */
export function normalizeRoute(path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

/**
 * Returns the localized path for a canonical English route.
 * English uses no prefix ("/", "/about/"); ID uses "/id/…"; ZH uses "/zh/…".
 */
export function localizedPath(locale: Locale, route: string): string {
  const normalized = normalizeRoute(route);
  if (locale === 'en') {
    return normalized;
  }
  return normalized === '/' ? `/${locale}/` : `/${locale}${normalized}`;
}

/**
 * Builds absolute URLs for self-canonical and hreflang alternates.
 */
export function getAlternates(route: string): Record<Locale | 'x-default', string> {
  const enUrl = new URL(localizedPath('en', route), SITE_URL).toString();
  const idUrl = new URL(localizedPath('id', route), SITE_URL).toString();
  const zhUrl = new URL(localizedPath('zh', route), SITE_URL).toString();
  return {
    en: enUrl,
    id: idUrl,
    zh: zhUrl,
    'x-default': enUrl,
  };
}
