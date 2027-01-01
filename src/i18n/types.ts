export type Locale = 'en' | 'id' | 'zh';

export type Localized<T = string> = Record<Locale, T>;

export const LOCALES: readonly Locale[] = ['en', 'id', 'zh'] as const;

export const LOCALE_META: Record<
  Locale,
  { label: string; nativeLabel: string; htmlLang: string; ogLocale: string; intlLocale: string }
> = {
  en: {
    label: 'EN',
    nativeLabel: 'English',
    htmlLang: 'en',
    ogLocale: 'en_US',
    intlLocale: 'en-US',
  },
  id: {
    label: 'ID',
    nativeLabel: 'Bahasa Indonesia',
    htmlLang: 'id',
    ogLocale: 'id_ID',
    intlLocale: 'id-ID',
  },
  zh: {
    label: '中文',
    nativeLabel: '简体中文',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    intlLocale: 'zh-CN',
  },
};
