import { en, type Dictionary } from './en';
import { id } from './id';
import { zh } from './zh';
import type { Locale } from './types';

export * from './types';
export * from './paths';

const DICTIONARIES: Record<Locale, Dictionary> = { en, id, zh };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? en;
}

/**
 * Resolves a localized record safely, warning during build if a locale is missing.
 */
export function pickLocale<T>(record: Record<Locale, T>, locale: Locale): T {
  const value = record[locale];
  if (value === undefined) {
    console.warn(`[i18n] Missing "${locale}" value, falling back to "en".`);
    return record.en;
  }
  return value;
}

/**
 * Validates at build time that every English UI key exists in ID and ZH.
 */
function verifyParity(base: Record<string, unknown>, target: Record<string, unknown>, lang: string, prefix = ''): void {
  for (const [key, val] of Object.entries(base)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (!(key in target)) {
      console.warn(`[i18n] Missing key "${fullKey}" in locale "${lang}".`);
      continue;
    }
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      verifyParity(val as Record<string, unknown>, target[key] as Record<string, unknown>, lang, fullKey);
    }
  }
}

verifyParity(en as unknown as Record<string, unknown>, id as unknown as Record<string, unknown>, 'id');
verifyParity(en as unknown as Record<string, unknown>, zh as unknown as Record<string, unknown>, 'zh');
