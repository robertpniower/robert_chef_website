// src/i18n.ts
import { getRequestConfig } from 'next-intl/server';

export const locales = ['en', 'es', 'ca'] as const;
export const defaultLocale = 'en';

const isSupportedLocale = (locale: string): locale is (typeof locales)[number] =>
  locales.includes(locale as (typeof locales)[number]);

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !isSupportedLocale(locale)) {
    locale = defaultLocale;
  }

  try {
    return {
      locale,
      messages: (await import(`./messages/${locale}.json`)).default,
    };
  } catch (error) {
    return {
      locale: defaultLocale,
      messages: (await import(`./messages/en.json`)).default,
    };
  }
});
