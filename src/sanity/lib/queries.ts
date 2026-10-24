import { groq } from "next-sanity";

// ─── Shared Fragments ──────────────────────────────────────────────────────────

/**
 * Shared GROQ projection for SanityImage fields.
 * Includes LQIP blur preview, dimensions, alt text, hotspot, and crop.
 */
export const imageFields = /* groq */ `{
  asset->{ _id, url, metadata { lqip, dimensions } },
  alt,
  hotspot,
  crop
}`;

// Documents written before multi-language support have no `language` field; they are Turkish.
const inLang = /* groq */ `coalesce(language, "tr") == $lang`;

// ─── Layout ────────────────────────────────────────────────────────────────────
// Her sayfada bir kez çekilir — header, footer, global ayarlar. Requires $lang.
export const layoutQuery = groq`{
  "settings": *[_type == "siteSettings"][0] {
    siteName,
    "siteTagline": *[_type == "homePage" && ${inLang}][0].siteTagline,
    logo ${imageFields},
    logoHeight,
    favicon { asset->{ _id, url } },
    contactInfo { phone, email, address, whatsappNumber, mapIframe, mapsUrl },
    googleRating, googleReviewCount,
    openingHours[] { day, open, close, closed },
    socialLinks[] { platform, url },
    gaId, gtmId, googleSearchConsoleId,
    defaultSeo { metaTitle, metaDescription },
    defaultOgImage ${imageFields}
  },
  "navigation": *[_type == "navigation" && ${inLang}][0] {
    headerLinks[] { label, href, openInNewTab, subLinks[] { label, href, openInNewTab } },
    footerLinks[] { label, href, openInNewTab, subLinks[] { label, href, openInNewTab } }
  }
}`;

// ─── Ana Sayfa ─────────────────────────────────────────────────────────────────

export const homePageQuery = groq`*[_type == "homePage" && ${inLang}][0] {
  heroTitle,
  heroPrimaryCta { label, href },
  galleryTitle, gallerySubtitle,
  galleryItems[] { _key, title, category, asset->{ _id, url, metadata { lqip, dimensions } }, alt, hotspot, crop },
  pricingTitle, pricingSubtitle,
  pricingPtTitle, pricingPtText, pricingPtItems[] { _key, title, text }, pricingPtCtaLabel,
  aboutTitle, aboutBody,
  aboutImage ${imageFields},
  teamTitle, teamSubtitle,
  teamMembers[] { _key, name, role, instagram, photo ${imageFields} },
  reviewsTitle, reviewsSubtitle,
  reviews[] { _key, author, rating, text, date },
  faqTitle, faqSubtitle,
  faqs[] { _key, question, answer },
  locationTitle, locationSubtitle, locationCtaLabel,
  seo
}`;

export const pricingPlansQuery = groq`*[_type == "pricingPlan"] | order(order asc, _createdAt asc) {
  _id,
  "duration": coalesce(select($lang == "en" => durationEn, $lang == "ru" => durationRu), duration),
  price, oldPrice,
  "note": select($lang == "en" => coalesce(noteEn, note), $lang == "ru" => coalesce(noteRu, note), note)
}`;

// Date filtering happens client-side: the page is ISR-cached, so a server-side
// filter would keep an expired announcement on screen until the next revalidation.
export const announcementsQuery = groq`*[_type == "announcement" && ${inLang}] | order(_createdAt desc) {
  _id, text, link, startsAt, endsAt
}`;

export const homeSitemapQuery = groq`*[_type == "homePage"] { "language": coalesce(language, "tr"), _updatedAt, "noIndex": seo.noIndex }`;

// ─── Varsayılan SEO ────────────────────────────────────────────────────────────

export const defaultSeoQuery = groq`*[_type == "siteSettings"][0] {
  "title": defaultSeo.metaTitle,
  "description": defaultSeo.metaDescription,
  "ogImage": defaultOgImage,
  siteName,
  favicon { asset->{ _id, url } },
  googleSearchConsoleId
}`;
