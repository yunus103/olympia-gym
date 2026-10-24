// Dependency-free so both the Sanity schema and client components can import it.
export const locales = ["tr", "en", "ru"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "tr";

export const localeMeta: Record<Locale, { name: string; ogLocale: string; intl: string }> = {
  tr: { name: "Türkçe", ogLocale: "tr_TR", intl: "tr-TR" },
  en: { name: "English", ogLocale: "en_US", intl: "en-US" },
  ru: { name: "Русский", ogLocale: "ru_RU", intl: "ru-RU" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function toLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}

/** The default locale lives at the site root; the others under their code. */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}
