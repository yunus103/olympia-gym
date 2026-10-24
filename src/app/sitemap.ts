import { MetadataRoute } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { homeSitemapQuery } from "@/sanity/lib/queries";
import { getSiteUrl } from "@/lib/utils";
import { Locale, defaultLocale, isLocale, localePath } from "@/i18n/config";

type SitemapPage = {
  language: string;
  _updatedAt?: string;
  noIndex?: boolean;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const pages = await cachedFetch<SitemapPage[]>(homeSitemapQuery, {}, { next: { tags: ["home"] } });

  const indexable = pages.filter((p): p is SitemapPage & { language: Locale } => isLocale(p.language) && !p.noIndex);
  const urlOf = (locale: Locale) => `${base}${localePath(locale)}`;

  // Every entry lists the whole language cluster (itself included), as Google expects for hreflang in sitemaps.
  const languages = {
    ...Object.fromEntries(indexable.map((p) => [p.language, urlOf(p.language)])),
    ...(indexable.some((p) => p.language === defaultLocale) && { "x-default": urlOf(defaultLocale) }),
  };

  return indexable.map((p) => ({
    url: urlOf(p.language),
    lastModified: p._updatedAt ? new Date(p._updatedAt) : undefined,
    changeFrequency: "weekly",
    priority: p.language === defaultLocale ? 1 : 0.8,
    alternates: { languages },
  }));
}
